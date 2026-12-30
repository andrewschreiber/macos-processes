// Check every cited URL, CVE and ATT&CK ID. Usage: node tools/verify.mts [--archive]  -> data/verified.json
// A result is kept, so a second run fetches only what is new or was unreachable. The page generator drops what failed here.
//   ok       the page answered (and, for a CVE or a technique, holds the ID)
//   blocked  the site refuses scripts (403, 429 and so on): the link stays, because the researcher opened it with another tool
//   dead     404, 410, no such host, or a redirect from a page to a site's home page: the link is dropped
//   https://web.archive.org/...  the page is gone and the Wayback Machine has a copy: the link goes to the copy
//   noid     the page answered and does not hold the ID: the entry is dropped
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const file = join(root, 'data/verified.json')
type State = 'ok' | 'blocked' | 'dead' | 'noid' | `https://web.archive.org/${string}`
const known: Record<string, State> = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const want = new Map<string, { url: string; id: string | null }>()
const add = (url: unknown, id: string | null = null) => { if (typeof url === 'string' && url) want.set(id ? `${id} ${url}` : url, { url, id }) }
for (const f of readdirSync(join(root, 'data/research')).filter(f => f.endsWith('.json'))) {
  const r = JSON.parse(readFileSync(join(root, 'data/research', f), 'utf8'))
  for (const k of ['busy', 'fixes', 'breaks', 'files', 'mdm']) for (const x of r[k]) add(x.source_url)
  for (const l of r.links) add(l.url)
  for (const c of r.cves) add(c.apple_url, c.id)
  for (const a of r.attack) add(a.url, a.id)
}
const pages = new Map<string, Promise<{ status: number; body: string }>>()
const busy = new Map<string, Promise<unknown>>()
async function get(url: string): Promise<{ status: number; body: string }> {
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' }, signal: AbortSignal.timeout(20_000) })
    // Apple closed its support forum in November 2026: every thread redirects to the home page of Apple Support.
    const depth = (u: string) => new URL(u).pathname.split('/').filter(Boolean).length
    if (r.redirected && depth(url) > 1 && depth(r.url) === 0) return { status: 404, body: '' }
    return { status: r.status, body: await r.text() }
  } catch (e) {
    return { status: (e as { cause?: { code?: string } }).cause?.code === 'ENOTFOUND' ? 404 : 0, body: '' }
  }
}
/** At most four requests at a time for each host. */
let turn = 0
function page(url: string): Promise<{ status: number; body: string }> {
  const key = url.split('#')[0]!
  let p = pages.get(key)
  if (!p) {
    const host = `${new URL(key).host} ${turn++ % 4}`
    p = (busy.get(host) ?? Promise.resolve()).then(() => get(key))
    busy.set(host, p); pages.set(key, p)
  }
  return p
}
await Promise.all([...want].filter(([k]) => !known[k] || known[k] === 'blocked').map(async ([key, { url, id }]) => {
  if (!/^https?:\/\/[^\s/]+\.[^\s/]+/.test(url)) { known[key] = 'dead'; return }
  // A technique page must be MITRE's, and a CVE must be on a page of Apple's.
  if (id && !(id.startsWith('T') ? /^https:\/\/attack\.mitre\.org\/techniques\// : /^https:\/\/support\.apple\.com\//).test(url)) { known[key] = 'noid'; return }
  const { status, body } = await page(url)
  if (status === 404 || status === 410) known[key] = 'dead'
  else if (status < 200 || status >= 300) known[key] = 'blocked'
  else known[key] = id && !body.includes(id) ? 'noid' : 'ok'
}))
// Look for a copy of what is gone, two requests at a time. Only with --archive, and not for a URL that has a copy:
// the archive blocks scripts that ask much. Search results also named internal mirrors of Apple's forum.
const MIRROR = /^https?:\/\/[\w-]*discussions[\w-]*-prz\.apple\.com\//
const gone = !process.argv.includes('--archive') ? [] : [...want].filter(([k, w]) => !w.id && !known[k]?.startsWith('https:') && (known[k] === 'dead' || MIRROR.test(k)) && /^https?:\/\/[^\s/]+\.[^\s/]+/.test(k)).map(([k]) => k)
let at = 0, unanswered = 0
await Promise.all([0, 1].map(async () => {
  while (at < gone.length) {
    const key = gone[at++]!, url = key.replace(MIRROR, 'https://discussions.apple.com/').replace(/[?#].*$/, '')
    known[key] = 'dead'
    for (let attempt = 1; attempt <= 4; attempt++) {
      const { status, body } = await get(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`)
      if (status === 200) { const c = JSON.parse(body).archived_snapshots?.closest; if (c?.status === '200') known[key] = c.url.replace(/^http:/, 'https:'); break }
      if (attempt === 4) unanswered++
      await new Promise(r => setTimeout(r, 5000 * attempt))
    }
  }
}))
const list = Object.fromEntries([...want.keys()].sort().map(k => [k, known[k]!]))
writeFileSync(file, JSON.stringify(list, null, 1) + '\n')
const n = (s: State) => Object.values(list).filter(v => v === s).length
console.log({ checked: want.size, ok: n('ok'), blocked: n('blocked'), dead: n('dead'), noid: n('noid'), archived: Object.values(list).filter(v => v.startsWith('https:')).length, unanswered })
console.log(Object.entries(list).filter(([, v]) => v === 'noid' || v === 'dead').slice(0, 20))
