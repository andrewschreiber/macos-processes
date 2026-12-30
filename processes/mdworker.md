---
name: "mdworker"
summary: "Spotlight's indexing worker, used by the metadata server, mds, to index files when a volume is mounted or a file changes."
summary_basis: documented
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdworker"
kind: daemon and agent
launchd_labels: ["com.apple.mdworker.single.arm64","com.apple.mdworker.single.x86_64","com.apple.mdworker.sizing","com.apple.metadata.mds.spindump"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdworker

Spotlight's indexing worker, used by the metadata server, mds, to index files when a volume is mounted or a file changes.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand |
| Connected with | Spotlight search, System Settings \> Spotlight, mdfind, mdls and mdutil commands, Spotlight importer plugins (.mdimporter) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mdworker](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdworker%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdworker%3A%20&process=mdworker) |

## What it does

mdworker checks the type of a changed file and picks a matching importer plugin (.mdimporter), which extracts text and metadata. The results go into the Spotlight index of that volume. Microsoft describes mdworker as heavily sandboxed. It can appear as several copies at once: in one test on macOS 27, each new file got its own mdworker process.

**History.** The manual page is dated January 19, 2006, so mdworker is at least that old.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdworker"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdworker`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0.82 s in 30 minutes, 0.85 s in the first hour after startup |
| Note | Spotlight was probably still indexing the new disk, so this is more than normal idle use |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

**`launchctl disable`** (`com.apple.metadata.mds.spindump`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Spotlight searches by content or metadata miss new and changed files. (inferred)
- mdfind and apps that query the index return missing or outdated results. (inferred)

**Supported way to turn it off.** sudo mdutil -a -i off turns indexing off for all volumes; -i on turns it back on. For single disks or folders, use System Settings \> Spotlight \> Search Privacy.

## Why it gets busy

- A volume is mounted or files change. (documented)
- A full index is being built, which Apple says can take hours or even days, depending on the amount of data. ([documented](https://support.apple.com/en-us/102321))
- A malformed file or faulty importer makes mdworker crash and restart repeatedly. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- Software builds create many files, so mds and mdworker compete with the build for CPU and disk. ([reported](https://github.com/ruby/ruby/pull/21238))
- Indexing after login or startup. Some macOS upgrades appear to have made this phase longer. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))

**Normal or not?** Several short-lived copies after file changes are expected, and long indexing is not by itself a fault. Repeated crashes and restarts in the log point to a problem file or importer.

## What you can do

- Rebuild the index of one disk or folder: add it to the list in System Settings \> Spotlight \> Search Privacy, wait a few seconds, remove it, and click Done. **Risk:** Indexing can take hours or even days. ([documented](https://support.apple.com/en-us/102321))
- Keep a busy folder, such as build output, out of the index. Leave it in the Search Privacy list, or add the suffix .noindex to its name. **Risk:** Spotlight no longer finds its files. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- If mdworker keeps crashing, find and remove the file that causes it. Uninstalling an old, broken importer may also help; mdimport -L lists those installed. **Risk:** Contents of those files may not be searchable without a working importer. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- On a temporary build machine that does not need search, turn indexing off: sudo mdutil -a -i off **Risk:** Jobs may rely on Spotlight, for example through mdfind or xcversion; check first. ([reported](https://github.com/ruby/ruby/pull/21238))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.
- **Mach services:** `com.apple.mdworker.single.arm64`, `com.apple.mdworker.single.x86_64`, `com.apple.mdworker.sizing`, `com.apple.metadata.mds.spindump`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.corespotlight.sender.importer`, `com.apple.private.disable-log-mach-ports`, `com.apple.private.no-read-procargs`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.cs.disable-library-validation`, `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## Files

- `/.Spotlight-V100`: Hidden folder at the root of each indexed volume that holds its Spotlight index. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `/Library/Spotlight`: Additional importers for all users. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `~/Library/Spotlight`: Importers for one user. Defenders should watch this folder: Microsoft describes unsigned importers being placed here. ([source](https://www.microsoft.com/en-us/security/blog/2025/07/28/sploitlight-analyzing-a-spotlight-based-macos-tcc-vulnerability))

## launchd jobs

- `com.apple.mdworker.single.arm64` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.single.arm64.plist`
- `com.apple.mdworker.single.x86_64` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.single.x86_64.plist`
- `com.apple.mdworker.sizing` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.mdworker.sizing.plist`
- `com.apple.metadata.mds.spindump` (daemon): `/System/Library/LaunchDaemons/com.apple.metadata.mds.spindump.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CI: Disable Spotlight indexing on macOS runners](https://github.com/ruby/ruby/pull/21238) (GitHub, 2026-12-26): Measures builds with indexing on and off on macOS 15 and 26. Gains on macOS 26 were inconclusive.
2. [Sploitlight: Analyzing a Spotlight-based macOS TCC vulnerability](https://www.microsoft.com/en-us/security/blog/2025/07/28/sploitlight-analyzing-a-spotlight-based-macos-tcc-vulnerability) (Microsoft Security Blog, 2025-07-28): Shows how importers could leak protected files. Apple fixed CVE-2025-31199 on March 31, 2025.
3. [Spotlight problems: mds\_stores and mdworker in trouble](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/) (The Eclectic Light Company, 2022-12-08): Diagnoses crashing importers, problem files, and damaged indexes.
4. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (The Eclectic Light Company, 2026-10-20): Follows new files through indexing on macOS 27, with launch times from the log.
5. [In the background: Spotlight indexing](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/) (The Eclectic Light Company, 2026-02-10): Timeline of indexing after login on macOS 26, and why long indexing may be normal.

## Not known yet

- What it connects to

## Discuss mdworker

Seen it use too much CPU, or know what is missing here? [Open an issue about mdworker](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdworker%3A%20&process=mdworker) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdworker%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mdworker.md)
