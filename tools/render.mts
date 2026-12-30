// Write processes/<slug>.md, README.md, llms.txt and index.json from the data files. Usage: node tools/render.mts
// Text from research is escaped, URLs that failed tools/verify.mts are dropped, and every field without data says so.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { entry } from './entry.mts'

const root = join(import.meta.dirname, '..')
const json = (f: string) => JSON.parse(readFileSync(join(root, f), 'utf8'))
const { os, processes } = json('data/inventory.json')
const measured = json('data/measurements.json')
const versions: Record<string, { version: string; present: string[]; moved: Record<string, string>; unknown: string[] }> = json('data/versions.json')
const checked = Object.values(versions)
const verified: Record<string, string> = existsSync(join(root, 'data/verified.json')) ? json('data/verified.json') : {}
const modified: Record<string, { hash: string; date: string }> = existsSync(join(root, 'data/modified.json')) ? json('data/modified.json') : {}
const today = new Date().toLocaleDateString('sv')
const SITE = 'https://usesour.com/docs/macos'

// Research text is plain text. Nothing in it may become markup, a table cell border or a link of its own.
const t = (s: unknown): string => String(s ?? '').replace(/\s+/g, ' ').trim().replace(/[\\`*_[\]<>|#]/g, c => `\\${c}`)
const code = (s: string): string => `\`${s.replace(/[`\n|]/g, '')}\``
const good = (url: unknown): url is string => typeof url === 'string' && /^https?:\/\//.test(url) && verified[url] !== 'dead'
const archived = (url: string): boolean => Boolean(verified[url]?.startsWith('https:'))
const href = (url: string): string => encodeURI(decodeURI2(archived(url) ? verified[url]! : url)).replace(/\(/g, '%28').replace(/\)/g, '%29')
function decodeURI2(u: string): string { try { return decodeURI(u) } catch { return u } }
/** `unchecked`: the second reader could not open the source. */
const src = (basis: string, url: unknown, unchecked = false): string => good(url) ? ` ([${new URL(url).hostname.replace(/^www\./, '')}](${href(url)}), ${basis}${unchecked ? ', not rechecked' : ''})` : ` (${basis})`
/** "13 to 27" for all checked versions, else the list. */
const span = (yes: string[]): string => yes.length === checked.length ? `${yes[0]} to ${yes.at(-1)}` : yes.join(', ')
const many = (n: number, one: string, more = `${one}s`) => `${n} ${n === 1 ? one : more}`
const ISSUES = 'https://github.com/andrewschreiber/macos-processes/issues'
const newIssue = (name: string) => `${ISSUES}/new?template=process.yml&title=${encodeURIComponent(`${name}: `)}&process=${encodeURIComponent(name)}`.replace(/\(/g, '%28').replace(/\)/g, '%29')
const issues = (name: string) => `${ISSUES}?q=${encodeURIComponent(`is:issue "${name}"`)}`.replace(/\(/g, '%28').replace(/\)/g, '%29')
const UNKNOWN = '*Not known yet.*'

// First matching rule wins. "Allowed to" is all that an entitlement proves.
const GROUPS: [string, RegExp][] = [
  ['Private user data', /\.tcc\.|^com\.apple\.private\.(contacts|calendar|photos|health)|addressbook|personal-information/i],
  ['Protected system storage', /^com\.apple\.rootless\.|\.security\.storage\./i],
  ['Security controls', /endpoint-security|syspolicy|xprotect|quarantine|bootpolicy|amfi/i],
  ['Credentials and keys', /keystore|keychain|localauthentication|applecredentialmanager|^com\.apple\.private\.(security\.)?ctk/i],
  ['Kernel and hardware', /iokit|kernel|nvram|driverkit|\bhid\b/i],
  ['Network and iCloud', /network|cloudkit|icloud|\baps\b|ids\./i],
]
const TCC: Record<string, string> = { kTCCServiceSystemPolicyAllFiles: 'all files (Full Disk Access)', kTCCServiceAddressBook: 'contacts', kTCCServiceCalendar: 'calendars', kTCCServiceReminders: 'reminders',
  kTCCServicePhotos: 'photos', kTCCServiceCamera: 'camera', kTCCServiceMicrophone: 'microphone', kTCCServiceScreenCapture: 'screen recording', kTCCServiceAccessibility: 'accessibility control',
  kTCCServiceListenEvent: 'keyboard and mouse events', kTCCServicePostEvent: 'sending keyboard and mouse events', kTCCServiceUbiquity: 'iCloud files', kTCCServiceMediaLibrary: 'media library' }

const REMOVAL: Record<string, string> = {
  removed_in_group_pass: `We removed it together with the rest of a group of ${measured.about.removalGroupSize} launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.`,
  removed_in_group_partly: `We removed only some of its launchd jobs, in a group of ${measured.about.removalGroupSize}. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.`,
}

type Any = any // eslint-disable-line
/** Major versions with the program, those without it, and those where it had another path. */
function inVersions(path: string) {
  const major = (v: { version: string }) => v.version.split('.')[0]!
  return { yes: checked.filter(v => v.present.includes(path) || v.moved[path]).map(major), no: checked.filter(v => !v.present.includes(path) && !v.moved[path] && !v.unknown.includes(path)).map(major),
    unknown: checked.filter(v => v.unknown.includes(path)).map(major),
    moved: checked.filter(v => v.moved[path]).map(v => [major(v), v.moved[path]!] as const) }
}
const RUNS: Record<string, string> = { 'vm-and-bare-metal': 'Macs and VMs', 'bare-metal-only': 'Macs only, not VMs', 'vm-only': 'VMs only', 'seen-on-bare-metal': 'Seen on a Mac, not yet in a VM', 'seen-in-vm': 'Seen in a VM, not yet on a Mac', 'not-seen': 'Not seen running yet' }
function runsOn(m: Any): string {
  const where = [m.seen?.mac.length ? `Mac: macOS ${m.seen.mac.join(', ')}` : '', m.seen?.vm.length ? `VM: macOS ${m.seen.vm.join(', ')}` : ''].filter(Boolean).join('; ')
  return `${RUNS[m.runsOn ?? 'not-seen']}${m.runsOnBecause ? `: ${m.runsOnBecause}` : ''}${where ? ` (${where})` : ''}`
}
type Row = { highCpu: boolean; fixes: boolean; thin: boolean; features: string[]; macos: string[]; runsOn: string; slug: string; name: string; path: string; kind: string; summary: string; basis: string | null; links: number; searched: boolean }
const entries: Row[] = []
const out = join(root, 'processes')
mkdirSync(out, { recursive: true })
const keep = new Set<string>()

function kindOf(p: Any): string {
  if (p.name === 'kernel_task') return 'kernel'
  const kinds = new Set(p.jobs.map((j: Any) => j.kind))
  if (p.path === '/sbin/launchd') return 'first system process'
  if (kinds.size) return ['daemon', 'agent', 'angel'].filter(k => kinds.has(k)).join(' and ')
  return /\.appex\//.test(p.path) ? 'app extension' : /\.xpc\//.test(p.path) ? 'XPC service' : /\.dext\//.test(p.path) ? 'driver' : /\.app\//.test(p.path) ? 'app' : 'helper'
}

function starts(p: Any): string {
  if (p.path === '/sbin/launchd') return 'With the system: the kernel starts it as process 1'
  if (!p.jobs.length) return p.name === 'kernel_task' ? 'With the system' : 'No launchd job of its own: another program or the system starts it'
  const how = new Set<string>()
  for (const j of p.jobs) {
    if (j.keepAlive === true) how.add('kept running by launchd')
    else if (j.runAtLoad) how.add(j.kind === 'daemon' ? 'at startup' : 'at login')
    if (j.keepAlive === 'conditional') how.add('restarted under conditions')
    if (j.startInterval || j.calendar) how.add('on a schedule')
    if (j.onDemand && !j.startInterval && !j.calendar) how.add('on demand')
  }
  const s = [...how].join(', '); return s[0]!.toUpperCase() + s.slice(1)
}

for (const p of processes as Any[]) {
  const r: Any = entry(p.slug)
  const m: Any = measured.processes[p.path] ?? {}
  const kind = kindOf(p)
  const v = inVersions(p.path)
  const unknown: string[] = []
  // A field without content is not shown in its place: it is named once, in "Not known yet".
  const list = (title: string, items: string[]): string => { if (!items.length) { unknown.push(title); return '' } return items.map(i => `- ${i}`).join('\n') }
  const text = (title: string, s: unknown): string => { if (!s) { unknown.push(title); return '' } return t(s) }
  const section = (title: string, ...parts: string[]): string => { const body = parts.filter(Boolean).join('\n\n'); return body ? `## ${title}\n\n${body}\n\n` : '' }
  const lead = (label: string, s: string): string => s && `**${label}** ${s}`

  const links = (r?.links ?? []).map((l: Any) => ({ ...l, score: l.about + l.evidence + l.resolution + l.version + l.new_information }))
    .filter((l: Any) => good(l.url) && l.about > 0 && l.score >= 4).sort((a: Any, b: Any) => b.score - a.score || String(b.date ?? '').localeCompare(String(a.date ?? ''))).slice(0, 5)
  const cves = (r?.cves ?? []).filter((c: Any) => /^CVE-\d{4}-\d{4,}$/.test(c.id) && good(c.apple_url) && verified[`${c.id} ${c.apple_url}`] !== 'noid')
  const attack = (r?.attack ?? []).filter((a: Any) => /^T\d{4}(\.\d{3})?$/.test(a.id) && good(a.url) && verified[`${a.id} ${a.url}`] !== 'noid')
  const summary = r?.summary && r.summary_basis !== 'unknown' ? r.summary : null
  const users = [...new Set(p.jobs.map((j: Any) => j.user ?? 'the logged-in user'))]
  const services = [...new Set(p.jobs.flatMap((j: Any) => j.machServices))] as string[]
  const sockets = [...new Set(p.jobs.flatMap((j: Any) => j.sockets))] as string[]
  // The kernel is not in a process list, so the desktop test says nothing about it.
  const d = p.name === 'kernel_task' ? null : m.desktop
  const removed = m.removal && m.removal.result !== 'not_tested'
  const cost: [string, string][] = []
  if (!measured.desktopMeasured || !d) unknown.push('Cost on a logged-in desktop')
  else if (!d.running) cost.push(['Idle desktop', d.spawns || d.seenAtStart ? 'Ran for a short time, gone when we measured' : 'Not running in our test VM'])
  else {
    if (d.memoryMb === null) unknown.push('Memory on a desktop')
    else cost.push(['Memory, idle desktop', `${d.memoryMb} MB${d.copies > 1 ? ` in ${d.copies} copies` : ''}`])
    cost.push(['CPU time, idle desktop', `${d.idleCpuSeconds === null ? '' : `${d.idleCpuSeconds} s in 30 minutes, `}${d.cpuSecondsSinceBoot} s in the first hour after startup`])
    if (d.note) cost.push(['Note', d.note])
    if (d.idleWakeups !== null) cost.push(['Wakeups, idle desktop', `${d.idleWakeups} in 30 minutes`])
  }
  if (d?.spawns) cost.push(['Started by launchd', `${many(d.spawns, 'time')} in the first hour`])
  if (m.loginScreen) cost.push(['Memory, login screen', `${m.loginScreen.minMb === m.loginScreen.maxMb ? m.loginScreen.minMb : `${m.loginScreen.minMb} to ${m.loginScreen.maxMb}`} MB${m.loginScreen.copies > 1 ? ` in up to ${m.loginScreen.copies} copies` : ''} (${many(m.loginScreen.runs, 'run')})`])
  if (m.minimalImageCpuMs) cost.push(['CPU time, minimal VM image', `${m.minimalImageCpuMs} ms in 15 minutes`])

  const rest = [...p.entitlements] as string[]
  const groups = GROUPS.map(([name, rule]) => { const hit = rest.filter(e => rule.test(e)); for (const h of hit) rest.splice(rest.indexOf(h), 1); return [name, hit] as const }).filter(([, hit]) => hit.length)
  const grants = [...new Set(p.privacyGrants.map((g: string) => TCC[g] ?? code(g)))] as string[]

  const name = t(p.name)
  const busy: Any[] = r?.busy ?? [], fixes: Any[] = r?.fixes ?? [], breaks: Any[] = r?.breaks ?? []
  const cpuText = [...busy.map(b => b.trigger), ...fixes.map(f => f.step), ...links.map((l: Any) => `${l.title} ${l.adds}`)].join(' ')
  const highCpu = busy.some(b => b.basis !== 'inferred') && /\bCPU\b|processor (time|use)/i.test(cpuText)
  const sourced = links.length || cves.length || [...busy, ...fixes, ...breaks, ...(r?.files ?? []), ...(r?.mdm ?? [])].some(x => good(x.source_url))
  // Nothing on the page but a guess and Apple's own file facts: search engines are asked to leave it out.
  const thin = (r?.summary_basis ?? 'unknown') !== 'documented' && r?.summary_basis !== 'reported' && !sourced && !busy.length && !fixes.length && !(d?.running)
  const busyList = list('Why it gets busy', busy.map(b => t(b.trigger) + src(b.basis, b.source_url, b.unchecked)))
  const normal = text('How to tell normal work from a problem', r?.normal)

  const md = `---
name: ${JSON.stringify(p.name)}
summary: ${JSON.stringify(summary)}
summary_basis: ${r?.summary_basis ?? 'null'}
path: ${JSON.stringify(p.path)}
kind: ${kind}
launchd_labels: ${JSON.stringify(p.jobs.map((j: Any) => j.label))}
macos_versions: ${JSON.stringify(v.yes)}
macos_versions_without: ${JSON.stringify(v.no)}
runs_on: ${m.runsOn ?? 'not-seen'}
seen_on_mac: ${JSON.stringify(m.seen?.mac ?? [])}
seen_in_vm: ${JSON.stringify(m.seen?.vm ?? [])}
checked_on: "${os.version} (${os.build})"
researched: ${r?.researched ?? 'null'}
---

# ${name}

${summary ? t(summary) : '*Nobody has documented what this process does, as far as we could find.*'}

macOS ${span(v.yes)} · ${RUNS[m.runsOn ?? 'not-seen']} · ${kind}${users.length || d?.running ? `, runs as ${(users.length ? users : d.users).map(t).join(' or ')}` : ''}

[Web page with charts](${SITE}/${p.slug})

${busyList ? section(highCpu ? `Why is ${name} using so much CPU?` : 'Why it gets busy', busyList, lead('Normal or not?', normal)) : section('Normal or not?', normal)}${section('What you can do',
    list('Fixes specific to this process', fixes.map(x => `${t(x.step)} **Risk:** ${t(x.risk)}${src(x.basis, x.source_url, x.unchecked)}`)))}## Is ${name} a virus?

${p.name === 'kernel_task' ? 'No. It is the kernel itself, so there is no program file to check.' : `The genuine ${name} is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of \`PID\`.

\`\`\`sh
codesign -v -R='anchor apple${p.codeId ? ` and identifier "${p.codeId}"` : ''}' PID && echo "signed by Apple"
\`\`\`

Apple's file is at ${code(p.path)}.`}

${section(`Can I disable ${name}?`,
    list('What stops working without it', breaks.map(b => t(b.what) + src(b.basis, b.source_url, b.unchecked))),
    lead('Supported way to turn it off.', text('A supported way to turn it off', r?.setting)),
    ...(m.launchctlDisable ?? []).map((x: Any) => `**\`launchctl disable\`** (${code(x.label)}). With System Integrity Protection on, ${x.sipOn === 'came back' ? 'the command reported success, but the service was back after a restart' : 'it stayed off after two restarts'}. With it off, ${x.sipOff === 'stayed off' ? 'it stayed off' : 'it was still loaded after a restart'}. [Tested with 80 others](../METHOD.md).`),
    lead('Our test.', removed ? (m.removal.note ? t(m.removal.note) : REMOVAL[m.removal.result]!) : (unknown.push('Result of removing it'), '')))}## What does ${name} do?

${[r?.role === '' ? '' : text('What it does in detail', r?.role), lead('Starts.', `${starts(p)}.`), lead('Connected with.', r?.features?.length ? `${r.features.map(t).join(', ')}.` : ''), lead('History.', r?.history ? t(r.history) : '')].filter(Boolean).join('\n\n')}

${cost.length ? section('What it costs', `| Measurement | Result |\n|---|---|\n${cost.map(([a, b]) => `| ${a} | ${b} |`).join('\n')}`, 'From test VMs, not limits for your Mac. [How we measured](../METHOD.md).') : ''}## Where it runs

- **macOS versions:** ${v.yes.join(', ')}${v.no.length ? `. Not in ${v.no.join(', ')}` : ''}${v.unknown.length ? `. Not known for ${v.unknown.join(', ')}` : ''}${[...Map.groupBy(v.moved, ([, at]) => at)].map(([at, m]) => `. In ${m.map(([n]) => n).join(', ')} at ${code(at)}`).join('')}
- **Mac or VM:** ${t(runsOn(m))}

## What it can reach

${[
    grants.length ? `- **Privacy:** Apple lets it use without asking you: ${grants.join(', ')}.` : '',
    `- **Entitlements:** ${p.entitlements.length ? `${p.entitlements.length}${groups.length ? `, among them ${groups.map(([n, h]) => `${n.replace(/^(?!Network and iCloud)./, c => c.toLowerCase())} (${h.length})`).join(', ')}` : ''}. They show what it may do, not what it does.` : 'none.'}`,
    services.length ? `- **Mach services:** ${services.length <= 5 ? services.map(code).join(', ') : `${services.length}, for example ${services.slice(0, 3).map(code).join(', ')}`}.` : '',
    sockets.length ? `- **Listening sockets:** ${sockets.map(code).join(', ')}.` : '',
    ((s: string) => s && `- **Network:** ${s}`)(text('What it connects to', r?.network)),
  ].filter(Boolean).join('\n')}
${p.entitlements.length ? `
<details><summary>All ${many(p.entitlements.length, 'entitlement')}</summary>

${[...groups, ...(rest.length ? [['Other', rest] as const] : [])].map(([n, h]) => `**${n}**\n\n${h.map(e => `- ${code(e)}`).join('\n')}`).join('\n\n')}

</details>
` : ''}
${section('Files', list('Its files on disk', (r?.files ?? []).map((x: Any) => `${code(x.path)}: ${t(x.note)}${good(x.source_url) ? ` ([source](${href(x.source_url)}))` : ''}`)))}${section('Management profile keys', (r?.mdm ?? []).filter((x: Any) => good(x.source_url)).map((x: Any) => `- ${code(x.key)}: ${t(x.effect)} ([source](${href(x.source_url)}))`).join('\n'))}${section('launchd jobs', p.jobs.map((j: Any) => `- ${code(j.label)} (${j.kind})${j.sessionTypes.length ? `, session: ${j.sessionTypes.join(', ')}` : ''}: ${code(j.plist)}`).join('\n'))}## Security history

${cves.length ? cves.map((c: Any) => `- [${c.id}](${href(c.apple_url)}), fixed in ${t(c.fixed_in)}: ${t(c.impact).replace(/\.$/, '')}.${c.match === 'names-process' ? '' : ` Apple names the component ${t(c.component)}, not this process.`}`).join('\n') : r ? 'We found no Apple security entry that names it. There may be one.' : UNKNOWN}
${attack.length ? `\n${attack.map((a: Any) => `- MITRE ATT&CK [${a.id}](${href(a.url)}) (${a.relation}): ${t(a.sentence)}`).join('\n')}\n` : ''}
${section('Discussion elsewhere', links.map((l: Any, i: number) => `${i + 1}. [${t(l.title)}](${href(l.url)}) (${[t(l.site), l.date ? t(l.date) : null, archived(l.url) ? 'archived copy' : null].filter(Boolean).join(', ')}): ${t(l.adds)}`).join('\n'))}## What is missing

${[...unknown, ...(links.length ? [] : ['A useful discussion of it'])].map((u, i) => i ? u.replace(/^[A-Z](?=[a-z ])/, c => c.toLowerCase()) : u).join(', ').replace(/$/, x => unknown.length || !links.length ? '.' : x)}

Do you know more, or did you see it misbehave? [Open an issue about ${name}](${newIssue(p.name)}) with your macOS version, or read the [existing issues](${issues(p.name)}).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
`
  const page = md.replace(/\n{3,}/g, '\n\n')
  if (/\[object |undefined|\bNaN\b/.test(page)) throw new Error(`${p.slug}: a value was not turned into text`)
  writeFileSync(join(out, `${p.slug}.md`), page)
  // The date of a page changes only when its text does: sitemaps and readers rely on it.
  const hash = createHash('sha256').update(page).digest('hex').slice(0, 16)
  if (modified[p.slug]?.hash !== hash) modified[p.slug] = { hash, date: today }
  keep.add(`${p.slug}.md`)
  entries.push({ highCpu, fixes: fixes.length > 0, thin, features: r?.features ?? [], macos: v.yes, runsOn: m.runsOn ?? 'not-seen', slug: p.slug, name: p.name, path: p.path, kind, summary: summary ?? '', basis: r?.summary_basis ?? null, links: links.length, searched: r !== null })
}
for (const f of readdirSync(out)) if (!keep.has(f)) rmSync(join(out, f))

entries.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
writeFileSync(join(root, 'index.json'), JSON.stringify({ macos: os, count: entries.length, macos_versions_checked: checked.map(v => v.version), processes: entries.map(({ slug, name, path, kind, summary, basis, macos, runsOn, highCpu, fixes, thin, features }) => ({ name, slug, path, kind, macos_versions: macos, runs_on: runsOn, summary: summary || null, summary_basis: basis, connected_with: features, reported_high_cpu: highCpu, has_fixes: fixes, little_known: thin, modified: modified[slug]!.date, markdown: `processes/${slug}.md`, url: `${SITE}/${slug}` })) }, null, 1) + '\n')
const row = (e: Row, url: string) => `- [${t(e.name)}](${url}): ${e.summary ? t(e.summary) : 'Not documented.'}`
writeFileSync(join(root, 'llms.txt'), `# macOS processes\n\n> What each background process of macOS ${os.version} does, what it costs, and what happens without it. ${entries.length} processes, one markdown file each. Unknown fields say so.\n\nMachine-readable list: ${SITE}/index.json\n\n## Processes\n\n${entries.map(e => row(e, `${SITE}/${e.slug}.md`)).join('\n')}\n`)
for (const slug of Object.keys(modified)) if (!keep.has(`${slug}.md`)) delete modified[slug]
writeFileSync(join(root, 'data/modified.json'), JSON.stringify(modified, null, 1) + '\n')
const readme = readFileSync(join(root, 'README.md'), 'utf8')
const [head] = readme.split('<!-- list -->')
writeFileSync(join(root, 'README.md'), `${head}<!-- list -->\n\n${entries.map(e => row(e, `processes/${e.slug}.md`)).join('\n')}\n`)
console.log({ pages: entries.length, researched: entries.filter(e => e.searched).length, withLinks: entries.filter(e => e.links).length })
