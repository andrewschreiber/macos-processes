---
name: "mds"
summary: "The Spotlight metadata server, a root background process that answers searches from Spotlight and all other macOS metadata API clients."
summary_basis: documented
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mds"
kind: daemon
launchd_labels: ["com.apple.metadata.mds"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mds

The Spotlight metadata server, a root background process that answers searches from Spotlight and all other macOS metadata API clients.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Spotlight search, Spotlight settings, Search Privacy, Time Machine, mdfind, mdls and mdutil commands |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mds](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mds%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mds%3A%20&process=mds) |

## What it does

launchd starts mds at load and keeps it alive; Microsoft says file changes trigger it to create sandboxed mdworker tasks that read them, and mds\_stores compresses the extracted text before it enters that volume's index. The man page says that mds has no configuration and that users should not run it by hand.

**History.** Spotlight arrived in Mac OS X 10.4 Tiger in 2005; the mds man page is dated January 19, 2006.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mds"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mds`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 40 MB |
| CPU time, idle desktop | 94.25 s in 30 minutes, 98.74 s in the first hour after startup |
| Note | Spotlight was probably still indexing the new disk, so this is more than normal idle use |
| Wakeups, idle desktop | 701 in 30 minutes |
| Memory, login screen | 15 to 16 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.metadata.mds`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Spotlight searches and all other clients of the metadata APIs. (inferred)
- Update notices may not appear for some apps whose files are excluded from Spotlight, and none appear if the whole internal disk is excluded. ([documented](https://support.apple.com/guide/mac-help/mchl1bb43b84/mac))
- Time Machine may be affected, because Apple says it requires indexing of the backup disk. ([inferred](https://support.apple.com/guide/mac-help/mchl1bb43b84/mac))

**Supported way to turn it off.** System Settings, Spotlight, Search Privacy excludes a disk or folder. For a whole volume, use sudo mdutil -i off /Volumes/NAME, and -i on to undo it. Apple says indexing of Time Machine backup disks cannot be turned off.

## Why it gets busy

- Building or rebuilding an index, which Apple says can take hours or even days, depending on the amount of data. ([documented](https://support.apple.com/en-us/102321))
- New or changed files, which are indexed soon after they are written. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))
- Index maintenance shortly after login, mostly on Macs shut down daily. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))
- Time Machine backups on APFS disks, which were linked to heavy mds\_stores load, reported as largely resolved in macOS Ventura. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- A malformed file or faulty importer that makes mdworker crash and restart repeatedly. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))

**Normal or not?** During a rebuild, mds, mds\_stores and often several mdworker processes are active together. Long indexing or maintenance is not in itself a bad sign, but repeated mdworker crashes in the log point to a problem file or importer.

## What you can do

- Rebuild the index of one disk or folder: add it in System Settings, Spotlight, Search Privacy, wait a few seconds, remove it, then click Done and quit System Settings. **Risk:** Incomplete search results for that item until indexing ends, which can take hours or days. ([documented](https://support.apple.com/en-us/102321))
- Run sudo mdutil -E / in Terminal to erase and rebuild the index. **Risk:** Full reindex with more load; a bad file or importer will probably cause the same trouble again. Only for a damaged index. ([reported](https://eclecticlight.co/2024/11/19/when-and-how-to-rebuild-spotlight-indexes/))
- Shut down, disconnect external disks, start up. If mds\_stores stays busy, rebuild the internal index, then reconnect and rebuild each disk. **Risk:** No Time Machine backups to disconnected disks; a rebuild may take a few hours. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- If mdworker keeps crashing, which the log normally records, try to identify and remove the file responsible. **Risk:** Removing the wrong file or breaking an app that needs it. Keep a copy. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 14, among them private user data (2), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mds`, `com.apple.metadata.mds.cachedelete`, `com.apple.metadata.mds.legacy`, `com.apple.metadata.mds.xpcs`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.library.deleted`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.spotlight`

**Other:** `com.apple.TextUnderstanding.DocumentUpdateHandler`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.private.CacheDelete`, `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.private.backupd.session`, `com.apple.private.corespotlight.internal`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.vfs.fsevents-watcher`, `com.apple.private.vfs.snapshot`, `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## Files

- `/.Spotlight-V100`: Hidden index folder at the root of each indexed volume, with the store in its Store-V2 folder. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))

## launchd jobs

- `com.apple.metadata.mds` (daemon): `/System/Library/LaunchDaemons/com.apple.metadata.mds.plist`

## Security history

- [CVE-2026-132360](https://support.apple.com/en-us/150144), fixed in macOS 26.7.4: An app may be able to gain root privileges. Apple names the component Spotlight, not this process.
- [CVE-2026-132335](https://support.apple.com/en-us/150144), fixed in macOS 26.7.4: A malicious app may be able to break out of its sandbox. Apple names the component Spotlight, not this process.
- [CVE-2026-145417](https://support.apple.com/en-us/150144), fixed in macOS 26.7.4: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.
- [CVE-2026-132346](https://support.apple.com/en-us/150144), fixed in macOS 26.7.4: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.
- [CVE-2026-20612](https://support.apple.com/en-us/126348), fixed in macOS 26.3: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [In the background: Spotlight indexing](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/) (eclecticlight.co, 2026-02-10): Times indexing steps on macOS 26.2 and explains why long maintenance can be normal.
2. [Sploitlight: Analyzing a Spotlight-based macOS TCC vulnerability](https://www.microsoft.com/en-us/security/blog/2025/07/28/sploitlight-analyzing-a-spotlight-based-macos-tcc-vulnerability) (microsoft.com, 2025-07-28): For defenders: how mds starts mdworker, and how a Spotlight plugin flaw fixed in March 2025 worked.
3. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (eclecticlight.co, 2026-10-20): Follows the indexing of test files in the macOS 27.0.1 log, second by second.
4. [Spotlight problems: mds\_stores and mdworker in trouble](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/) (eclecticlight.co, 2022-12-08): Explains mdworker crash loops and mds\_stores load from Time Machine backups, with ordered diagnostic steps.
5. [When and how to rebuild Spotlight indexes](https://eclecticlight.co/2024/11/19/when-and-how-to-rebuild-spotlight-indexes/) (eclecticlight.co, 2024-11-19): Says when a rebuild helps or does not, and which mdutil options to avoid.

## Not known yet

- What it connects to

## Discuss mds

Seen it use too much CPU, or know what is missing here? [Open an issue about mds](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mds%3A%20&process=mds) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mds%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mds.md)
