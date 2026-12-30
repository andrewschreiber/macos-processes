// One research entry as the pages show it: data/research, with the corrections of data/audit and the shorter wording of data/concise.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

type Any = any // eslint-disable-line
const root = join(import.meta.dirname, '..')
const json = (f: string): Any => JSON.parse(readFileSync(join(root, f), 'utf8'))

/** Every text of an entry with a way to replace it. The key is stable within one entry. */
export function texts(r: Any): { key: string; text: string; set: (s: string) => void }[] {
  const out: { key: string; text: string; set: (s: string) => void }[] = []
  const add = (o: Any, field: string, key: string) => { if (typeof o[field] === 'string' && o[field]) out.push({ key, text: o[field], set: s => { o[field] = s } }) }
  for (const f of ['summary', 'role', 'history', 'normal', 'setting', 'network']) add(r, f, f)
  const lists: Record<string, string[]> = { busy: ['trigger'], fixes: ['step', 'risk'], breaks: ['what'], files: ['note'], mdm: ['effect'], links: ['adds'] }
  for (const [k, fields] of Object.entries(lists)) for (const [i, x] of r[k].entries()) for (const f of fields) add(x, f, `${k}.${i}.${f}`)
  return out
}

/** Apply the second reading (tools/audit.mts): corrected wording in, contradicted claims out. */
function corrected(r: Any, slug: string): Any {
  const f = `data/audit/${slug}.json`
  if (!existsSync(join(root, f))) return r
  const a = json(f)
  if (a.summary_fix) r.summary = a.summary_fix
  if (a.role_fix) r.role = a.role_fix
  const MAIN: Record<string, string> = { busy: 'trigger', fixes: 'step', breaks: 'what', files: 'note', mdm: 'effect', links: 'adds' }
  const drop = new Set<unknown>()
  for (const c of a.claims) {
    const x = r[c.kind][c.i]
    // Researched again after this reading: the reading is about other text.
    if (!x || (x.source_url ?? x.apple_url ?? x.url) !== c.url) continue
    if (c.verdict === 'unreachable') x.unchecked = true
    if (c.kind === 'links' && typeof c.about === 'number') x.about = Math.min(2, Math.max(0, c.about))
    if (c.verdict === 'wrong' || (c.verdict === 'overstated' && (!c.fix || !MAIN[c.kind]))) drop.add(x)
    else if (c.verdict === 'overstated') {
      // The claim that the second reader saw began with the path or key: a correction may repeat it.
      const name = `${x.path ?? x.key ?? ''}: `
      x[MAIN[c.kind]!] = name !== ': ' && c.fix.startsWith(name) ? c.fix.slice(name.length) : c.fix; if (c.kind === 'fixes' && c.risk) x.risk = c.risk }
  }
  for (const k of ['busy', 'fixes', 'breaks', 'files', 'mdm', 'cves', 'attack', 'links']) r[k] = r[k].filter((x: Any) => !drop.has(x))
  return r
}

/** The entry, or null when nobody researched it. Without `short`, the wording is the one before the shortening pass. */
export function entry(slug: string, short = true): Any {
  if (!existsSync(join(root, `data/research/${slug}.json`))) return null
  const r = corrected(json(`data/research/${slug}.json`), slug)
  const f = `data/concise/${slug}.json`
  if (short && existsSync(join(root, f))) {
    // Pairs of old and new text: a text that changed since then keeps its own wording.
    const pairs = new Map<string, string>(json(f).pairs)
    for (const t of texts(r)) if (pairs.has(t.text)) t.set(pairs.get(t.text)!)
  }
  return r
}
