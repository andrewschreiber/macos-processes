// Collect every macOS background process and the facts this Mac can state about it.
// Usage: node tools/inventory.mts [ps-file ...]   -> data/inventory.json (about a minute)
// A process is in scope if launchd has a job for it, or if it was seen running from a system path
// (this Mac's ps, plus any ps listing given as an argument). No process arguments are read, and only
// paths on the system volume are kept, so nothing personal can enter the file.
import { execFile } from 'node:child_process'
import { availableParallelism } from 'node:os'
import { promisify } from 'node:util'
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'

type Plist = Record<string, unknown>
interface Job { label: string; kind: 'daemon' | 'agent' | 'angel'; user: string | null; runAtLoad: boolean; keepAlive: boolean | 'conditional'; sockets: string[]; onDemand: boolean
  startInterval: number | null; calendar: boolean; machServices: string[]; sessionTypes: string[]; plist: string
  waitsFor: string[]; hardware: Record<string, unknown> | null }
interface Proc { slug: string; name: string; path: string; jobs: Job[]; seenRunning: boolean; codeId: string | null; sizeBytes: number | null
  archs: string[]; entitlements: string[]; privacyGrants: string[]; launchConstraints: boolean; frameworks: string[]; man: string | null; bundle: string | null }

const exec = promisify(execFile)
const run = async (cmd: string, args: string[]): Promise<string> => {
  try { return (await exec(cmd, args, { encoding: 'utf8', maxBuffer: 64e6 })).stdout } catch { return '' }
}
/** Map with a limit on how many run at once; the result keeps the input order. */
async function pool<T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length)
  let next = 0
  const worker = async () => { while (next < items.length) { const i = next++; out[i] = await fn(items[i]!) } }
  await Promise.all(Array.from({ length: Math.min(10, availableParallelism()) }, worker))
  return out
}
const SYSTEM = /^\/(System\/|usr\/(libexec|sbin|bin)\/|sbin\/|bin\/|Library\/Apple\/)/
// Programs a person or a script starts by hand: in scope only when launchd has a job for them.
// launchd is the one process there that no launchd job starts.
const TOOL_DIR = /^\/(usr\/bin|usr\/sbin|bin|sbin(?!\/launchd$))\//

/** Some values depend on a feature flag: {"#IfFeatureFlagEnabled": flag, "#Then": value}. */
const flat = (v: unknown): string => typeof v === 'object' && v !== null && '#Then' in v ? `${(v as Record<string, unknown>)['#Then']} (behind a feature flag)` : String(v)

const jobs = new Map<string, Job[]>()
const unresolved: string[] = []
for (const [dir, kind] of [['/System/Library/LaunchDaemons', 'daemon'], ['/System/Library/LaunchAgents', 'agent'], ['/System/Library/LaunchAngels', 'angel'],
  ['/Library/Apple/System/Library/LaunchDaemons', 'daemon'], ['/Library/Apple/System/Library/LaunchAgents', 'agent'], ['/System/Cryptexes/App/System/Library/LaunchAgents', 'agent']] as const) {
  await pool(readdirSync(dir).filter(f => f.endsWith('.plist')).sort(), async file => {
    const plist = join(dir, file)
    const text = await run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', plist])
    let p: Plist
    // Plists with data or date values do not convert to JSON: read the keys we need one by one.
    if (text) p = JSON.parse(text) as Plist
    else {
      p = {}
      for (const key of ['Label', 'Program', 'ProgramArguments', 'UserName', 'RunAtLoad', 'KeepAlive', 'MachServices', 'Sockets', 'StartInterval', 'LimitLoadToSessionType']) {
        const v = await run('/usr/bin/plutil', ['-extract', key, 'json', '-o', '-', plist]) || (await run('/usr/bin/plutil', ['-extract', key, 'raw', '-o', '-', plist])).trim()
        if (v) try { p[key] = JSON.parse(v) } catch { p[key] = v }
      }
    }
    const args = p.ProgramArguments as string[] | undefined
    const prog = (p.Program as string | undefined) ?? args?.[0]
    if (!prog || !prog.startsWith('/')) { unresolved.push(plist); return }
    const session = p.LimitLoadToSessionType
    const job: Job = {
      label: String(p.Label ?? basename(file, '.plist')), kind, user: (p.UserName === undefined ? null : flat(p.UserName)) ?? (kind === 'daemon' ? 'root' : null),
      runAtLoad: p.RunAtLoad === true, keepAlive: typeof p.KeepAlive === 'object' ? 'conditional' : p.KeepAlive === true, sockets: Object.keys((p.Sockets as object | undefined) ?? {}).sort(),
      onDemand: p.RunAtLoad !== true && (p.KeepAlive === undefined || p.KeepAlive === false),
      startInterval: typeof p.StartInterval === 'number' ? p.StartInterval : null, calendar: p.StartCalendarInterval !== undefined,
      machServices: Object.keys((p.MachServices as object | undefined) ?? {}).sort(),
      sessionTypes: session === undefined ? [] : [session].flat().map(flat), plist,
      // IOKit classes whose appearance starts the job, and the hardware that launchd loads it on.
      waitsFor: [...new Set(Object.values((p.LaunchEvents as Record<string, Record<string, Record<string, unknown>>> | undefined)?.['com.apple.iokit.matching'] ?? {})
        .flatMap(m => [m.IOProviderClass ?? m.IOClass ?? []].flat() as string[]))].sort(),
      hardware: (p.LimitLoadToHardware as Record<string, unknown> | undefined) ?? null,
    }
    // A folder can show the job of another one through a link.
    if (!jobs.get(prog)?.some(j => j.label === job.label && basename(j.plist) === file)) jobs.set(prog, [...(jobs.get(prog) ?? []), job])
  })
}
for (const list of jobs.values()) list.sort((a, b) => a.plist.localeCompare(b.plist))

// Paths seen in earlier runs stay in scope: a process that is idle today is still a process.
const seenFile = join(import.meta.dirname, '../data/seen-paths.txt')
const seen = new Set<string>(existsSync(seenFile) ? readFileSync(seenFile, 'utf8').split('\n').filter(Boolean) : [])
const listings = [await run('/bin/ps', ['-axo', 'comm=']), ...process.argv.slice(2).map(f => readFileSync(f, 'utf8'))]
for (const line of listings.flatMap(l => l.split('\n'))) {
  const path = line.slice(line.indexOf('/')).trim()
  if (line.includes('/') && SYSTEM.test(path)) seen.add(path)
}

writeFileSync(seenFile, [...seen].filter(p => !TOOL_DIR.test(p) || jobs.has(p)).sort().join('\n') + '\n')

const manText = async (name: string): Promise<string | null> => {
  const file = (await run('/usr/bin/man', ['-w', '8', name])).trim() || (await run('/usr/bin/man', ['-w', '1', name])).trim()
  if (!file || !existsSync(file)) return null
  const text = (await run('/bin/sh', ['-c', 'mandoc -T ascii "$1" 2>/dev/null | col -bx', 'sh', file])).trim()
  return text ? text.slice(0, 4000) : null
}

const paths = [...new Set([...jobs.keys(), ...[...seen].filter(p => !TOOL_DIR.test(p))])].filter(p => p !== '/usr/bin/true').sort()
const missing: string[] = []
const procs = (await pool(paths, async (path): Promise<Proc | null> => {
  if (!existsSync(path)) { missing.push(path); return null }
  const real = realpathSync(path)
  const sig = await run('/bin/sh', ['-c', 'codesign -d --verbose=4 "$1" 2>&1', 'sh', real])
  const ents = await run('/bin/sh', ['-c', 'codesign -d --entitlements - --xml "$1" 2>/dev/null | plutil -convert xml1 -o - - 2>/dev/null', 'sh', real])
  // Top-level keys only: nested ones are indented by two tabs or more.
  const entitlements = [...ents.matchAll(/^\t<key>([^<]+)<\/key>/gm)].map(m => m[1]!).sort()
  // Data that Apple lets this program read without asking the user.
  const grants = ents.match(/<key>com\.apple\.private\.tcc\.allow<\/key>\s*<array>([\s\S]*?)<\/array>/)?.[1] ?? ''
  const libs = (await run('/usr/bin/otool', ['-L', real])).split('\n').slice(1).map(l => l.trim().split(' ')[0]!).filter(l => l.includes('.framework/'))
  const bundle = path.match(/^(.*\.(?:app|xpc|appex|bundle|framework))\//)?.[1] ?? null
  return {
    slug: '', name: basename(path), path, jobs: jobs.get(path) ?? [], seenRunning: seen.has(path),
    codeId: sig.match(/^Identifier=(.+)$/m)?.[1] ?? null, sizeBytes: statSync(real).size,
    archs: (await run('/usr/bin/lipo', ['-archs', real])).trim().split(/\s+/).filter(Boolean), entitlements,
    privacyGrants: [...grants.matchAll(/<string>([^<]+)<\/string>/g)].map(m => m[1]!).sort(), launchConstraints: /launch constraint/i.test(sig),
    frameworks: [...new Set(libs.map(l => l.match(/([^/]+)\.framework\//)![1]!))].sort(), man: await manText(basename(path)), bundle,
  }
})).filter(p => p !== null)
procs.push({ slug: '', name: 'kernel_task', path: '/System/Library/Kernels/kernel', jobs: [], seenRunning: true, codeId: null, sizeBytes: null, archs: [], entitlements: [], privacyGrants: [], launchConstraints: false, frameworks: [], man: null, bundle: null })

// Slug = the process name. Two binaries with one name get the parent folder's name added.
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '')
const count = new Map<string, number>()
for (const p of procs) count.set(clean(p.name), (count.get(clean(p.name)) ?? 0) + 1)
const used = new Set<string>()
for (const p of procs) {
  let slug = clean(p.name)
  if (count.get(slug)! > 1) {
    const parent = p.bundle ? basename(p.bundle).replace(/\.\w+$/, '') : basename(dirname(p.path))
    slug = clean(`${p.name}-${parent}`)
  }
  for (let n = 2, base = slug; used.has(slug); n++) slug = `${base}-${n}`
  used.add(slug); p.slug = slug
}
procs.sort((a, b) => a.slug.localeCompare(b.slug))

const os = { version: (await run('/usr/bin/sw_vers', ['-productVersion'])).trim(), build: (await run('/usr/bin/sw_vers', ['-buildVersion'])).trim() }
const out = join(import.meta.dirname, '../data/inventory.json')
mkdirSync(dirname(out), { recursive: true })
// Apple's man pages are not ours to publish: their text goes to a file that git ignores, for the research prompt only.
writeFileSync(join(dirname(out), 'man.json'), JSON.stringify(Object.fromEntries(procs.filter(p => p.man).map(p => [p.path, p.man])), null, 1) + '\n')
writeFileSync(out, JSON.stringify({ os, processes: procs.map(p => ({ ...p, man: p.man !== null })) }, null, 1) + '\n')
const n = (f: (p: Proc) => boolean) => procs.filter(f).length
console.log({ os, total: procs.length, withJob: n(p => p.jobs.length > 0), seenOnly: n(p => p.jobs.length === 0), running: n(p => p.seenRunning),
  man: n(p => p.man !== null), entitled: n(p => p.entitlements.length > 0), missing: missing.length, unresolved: unresolved.length })
console.log('missing', missing.slice(0, 15), 'unresolved', unresolved.slice(0, 15))
console.log('renamed', procs.filter(p => p.slug !== clean(p.name)).map(p => p.slug))
