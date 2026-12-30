---
name: "mds_stores"
summary: "Part of Spotlight. Compresses text extracted from files and adds it to each volume's search index."
summary_basis: reported
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mds_stores"
kind: daemon
launchd_labels: ["com.apple.metadata.mds.index","com.apple.metadata.mds.index.readonly"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mds\_stores

Part of Spotlight. Compresses text extracted from files and adds it to each volume's search index.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_mds\_stores (behind a feature flag), root |
| Starts | On demand |
| Connected with | Spotlight search, System Settings \> Spotlight, Search Privacy list |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mds\_stores](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mds_stores%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mds_stores%3A%20&process=mds_stores) |

## What it does

It works alongside the mds daemon, on text that mdworker processes extract. launchd defines two jobs for it, com.apple.metadata.mds.index and the read-only com.apple.metadata.mds.index.readonly.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mds_stores"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mds_stores`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 24 MB |
| CPU time, idle desktop | 126.85 s in 30 minutes, 138.14 s in the first hour after startup |
| Note | Spotlight was probably still indexing the new disk, so this is more than normal idle use |
| Wakeups, idle desktop | 206 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 7.9 to 8.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

**`launchctl disable`** (`com.apple.metadata.mds.index`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Searches by content would probably miss new and changed files. (inferred)
- Interrupting routine maintenance may affect search results. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))

**Supported way to turn it off.** To exclude a disk or folder: System Settings \> Spotlight \> Search Privacy. To turn a volume's indexing off: sudo mdutil -i off /Volumes/NAME (-i on turns it back on).

## Why it gets busy

- First indexing of a Mac or disk. Apple says this can take hours or even days, depending on the amount of data. Later updates are much faster. ([documented](https://support.apple.com/en-nz/102321))
- New or changed files, which are indexed within seconds. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))
- Login on a Mac that is shut down daily, shortly followed by extensive indexing and index maintenance. ([reported](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/))
- Connected Time Machine backup disks, a common cause after backups moved to APFS, reported as largely resolved in macOS Ventura. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- A forced index rebuild, which can take many hours or days for all volumes. ([reported](https://eclecticlight.co/2024/11/19/when-and-how-to-rebuild-spotlight-indexes/))

**Normal or not?** Heavy work during first indexing or a rebuild can last hours or days and does not alone mean the index is damaged. In a test on macOS 27.0.1, indexing a few small new files ended within about seven seconds.

## What you can do

- Let indexing finish. Leave the Mac idle, on power and online, which Apple says speeds it up. **Risk:** Can take hours or even days; Mail may report incomplete indexing until then. ([documented](https://support.apple.com/en-nz/102321))
- Shut down and disconnect all external disks, above all Time Machine disks. Start up, wait five minutes, then check mds\_stores in Activity Monitor. Reconnect disks one at a time. **Risk:** No Time Machine backups to a disconnected disk. ([reported](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/))
- Reindex one disk or folder. Add it to System Settings \> Spotlight \> Search Privacy, wait a few seconds, remove it, click Done, then quit System Settings. **Risk:** Reindexing can take hours or even days with a large amount of data. ([documented](https://support.apple.com/en-nz/102321))
- If the index is known to be damaged, run sudo mdutil -E / in Terminal to erase and rebuild the Data volume's index. **Risk:** Erases the index. Rebuilding all volumes can take many hours or days, and a malformed file that crashes an importer can cause the failure again. ([reported](https://eclecticlight.co/2024/11/19/when-and-how-to-rebuild-spotlight-indexes/))

## What it can reach

- **Entitlements:** 7, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mds.index`, `com.apple.metadata.mds.index.xpc`, `com.apple.metadata.mds.index.readonly`, `com.apple.metadata.mds.index.readonly.xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.spotlight`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`

**Other:** `com.apple.coreduetd.allow`, `com.apple.private.corespotlight.internal`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## Files

- `.Spotlight-V100`: Hidden folder at the root of each indexed volume, holding its Spotlight index. ([source](https://eclecticlight.co/2026/07/04/spotlight-and-core-spotlight-are-different/))
- `.Spotlight-V100/Store-V2`: The index store, in a subfolder named with a UUID. Includes store.db, in a proprietary format. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))
- `.Spotlight-V100/VolumeConfiguration.plist`: The volume's index settings, including exclusions, options and the list of stores. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))

## launchd jobs

- `com.apple.metadata.mds.index` (daemon): `/System/Library/LaunchDaemons/com.apple.metadata.mds.index.plist`
- `com.apple.metadata.mds.index.readonly` (daemon): `/System/Library/LaunchDaemons/com.apple.metadata.mds.index.readonly.plist`

## Security history

- [CVE-2025-43333](https://support.apple.com/en-ae/125110), fixed in macOS Tahoe 26: An app may be able to gain root privileges. Apple names the component Spotlight, not this process.
- [CVE-2025-24197](https://support.apple.com/en-ae/125110), fixed in macOS Tahoe 26: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.
- [CVE-2025-46306](https://support.apple.com/en-ae/125110), fixed in macOS Tahoe 26: Processing a maliciously crafted Keynote file may disclose memory contents. Apple names the component Spotlight, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Spotlight problems: mds\_stores and mdworker in trouble](https://eclecticlight.co/2022/12/08/spotlight-problems-mds_stores-and-mdworker-in-trouble/) (The Eclectic Light Company, 2022-12-08): Ordered steps for high CPU, with log examples of text compression and index creation.
2. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (The Eclectic Light Company, 2026-10-20): Log timeline of indexing on macOS 27.0.1, from file creation to final compression.
3. [Fix mds\_stores on Mac Using Excess Memory & CPU](https://osxdaily.com/2026/05/29/fix-mds_stores-on-mac-using-excess-memory-cpu/) (OSXDaily, 2026-05-29): One case of very high memory use, with simple workarounds without Terminal.
4. [In the background: Spotlight indexing](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/) (The Eclectic Light Company, 2026-02-10): When indexing and maintenance run, including after login.
5. [When and how to rebuild Spotlight indexes](https://eclecticlight.co/2024/11/19/when-and-how-to-rebuild-spotlight-indexes/) (The Eclectic Light Company, 2024-11-19): When a rebuild helps, and why forcing one often lengthens the wait.

## Not known yet

- What it connects to

## Discuss mds\_stores

Seen it use too much CPU, or know what is missing here? [Open an issue about mds\_stores](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mds_stores%3A%20&process=mds_stores) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mds_stores%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mds_stores.md)
