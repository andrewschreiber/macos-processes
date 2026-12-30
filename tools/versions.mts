// In which macOS versions is each program present? Usage: node tools/versions.mts <system volume>[:<os cryptex>:<app cryptex>] [...]  -> data/versions.json
// Each argument is the root of a system volume that is mounted read-only, with its two cryptexes (disk images on the Preboot volume that
// hold WebKit, Safari and parts of the system). Without them, what lives there counts as unknown. The version is read from the volume, and results of other versions stay.
import { execFile } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = join(import.meta.dirname, '..')
const file = join(root, 'data/versions.json')
type Found = { version: string; build: string; present: string[]; moved: Record<string, string>; unknown: string[] }
const all: Record<string, Found> = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
const { processes }: { processes: { name: string; path: string }[] } = JSON.parse(readFileSync(join(root, 'data/inventory.json'), 'utf8'))
const shared = Map.groupBy(processes, p => basename(p.path))

await Promise.all(process.argv.slice(2).map(async argument => {
  const [mount, osCryptex, appCryptex] = argument.split(':') as [string, string?, string?]
  const plist = JSON.parse((await run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', join(mount, 'System/Library/CoreServices/SystemVersion.plist')])).stdout)
  const programs = async (base: string): Promise<string[]> => {
    const where = ['System/Library', 'System/Applications', 'usr', 'sbin', 'bin'].map(d => join(base, d)).filter(d => existsSync(d))
    const list = (await run('/usr/bin/find', [...where, '-type', 'f', '-perm', '+111'], { maxBuffer: 2 ** 30 }).catch(e => e as { stdout: string })).stdout
    return list.split('\n').filter(Boolean).map(f => f.slice(base === '/' ? 0 : base.length))
  }
  const [sys, os, app] = await Promise.all([programs(mount), osCryptex ? programs(osCryptex) : [], appCryptex ? programs(appCryptex) : []])
  // Apple ships some programs as templates that the installer copies to the data volume.
  const files = new Set([...sys.map(f => f.replace(/^\/System\/Library\/Templates\/Data(?=\/)/, '')), ...os, ...app])
  // Kept so that a process that joins the inventory later can be looked up without the image.
  if (process.env.PROGRAM_LISTS) writeFileSync(join(process.env.PROGRAM_LISTS, `${plist.ProductVersion}.txt`), [...files].sort().join('\n') + '\n')
  const names = Map.groupBy(files, f => basename(f))
  const r: Found = { version: plist.ProductVersion, build: plist.ProductBuildVersion, present: [], moved: {}, unknown: [] }
  for (const p of processes) {
    const path = p.path.replace(/^\/System\/(Volumes\/Preboot\/)?Cryptexes\/(App|OS)(?=\/)/, '')
    // Bundles reach one program by several paths, so follow the links of the volume as well.
    if (files.has(path) || [mount, osCryptex, appCryptex].some(b => b && existsSync(join(b, path)))) { r.present.push(p.path); continue }
    // Apple updates /Library/Apple outside the system volume, so a program can be missing here and still be on such a Mac.
    if (path.startsWith('/Library/Apple/') && !names.has(basename(path))) { r.unknown.push(p.path); continue }
    if (!osCryptex && (path !== p.path || /WebKit|Safari/.test(path))) { r.unknown.push(p.path); continue }
    const other = names.get(basename(p.path)) ?? []
    // A name that several programs share proves nothing about this one.
    if (other.length === 1 && shared.get(basename(p.path))!.length === 1) r.moved[p.path] = other[0]!
  }
  all[r.version] = r
  console.log(r.version, r.build, { files: files.size, present: r.present.length, moved: Object.keys(r.moved).length, unknown: r.unknown.length, absent: processes.length - r.present.length - Object.keys(r.moved).length - r.unknown.length })
}))
const sorted = Object.fromEntries(Object.entries(all).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })))
writeFileSync(file, JSON.stringify(sorted, null, 1) + '\n')
