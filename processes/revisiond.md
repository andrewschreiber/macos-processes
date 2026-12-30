---
name: "revisiond"
summary: "Manages the saved versions of documents that apps show under File > Revert To > Browse All Versions."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/GenerationalStorage.framework/Versions/A/Support/revisiond"
kind: daemon
launchd_labels: ["com.apple.revisiond"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# revisiond

Manages the saved versions of documents that apps show under File \> Revert To \> Browse All Versions.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/revisiond)

## Why it gets busy

- Apps save versions every hour, more often during many changes, and when you open, save, duplicate, lock, rename or revert a document. ([support.apple.com](https://support.apple.com/guide/mac-help/view-and-restore-past-versions-of-documents-mh40710/mac), documented)
- Version store housekeeping runs after startup and may repeat at intervals. ([eclecticlight.co](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/), reported)
- Large files with many versions make the store grow, in some cases beyond 100 GB. ([eclecticlight.co](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/), reported)

**Normal or not?** It normally runs all the time as root; Activity Monitor may show it only with View \> All Processes. The most commonly reported problem is a very large version store.

## What you can do

- To remove one version, open the document, browse to that version, show the menu bar and choose File \> Revert To \> Delete This Version. **Risk:** Treat as permanent: deleted versions are reported to be unrecoverable and are not in backups. ([support.apple.com](https://support.apple.com/guide/mac-help/view-and-restore-past-versions-of-documents-mh40710/mac), documented)
- To drop all versions of a large document, duplicate it in the Finder, delete the original, rename the duplicate, then restart so housekeeping can reclaim the space. **Risk:** Loses every earlier version. Check that the duplicate opens before deleting the original. ([eclecticlight.co](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/), reported)
- If the whole Mac hangs and a spindump shows processes blocked by revisiond in removexattr, update to macOS 26.4 or later. Apple confirmed a fix for this APFS deadlock there. **Risk:** Fixes only that rare deadlock, not a large version store. ([developer.apple.com](https://developer.apple.com/forums/thread/819540?page=2), documented, not rechecked)

## Is revisiond a virus?

The genuine revisiond is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.revisiond"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GenerationalStorage.framework/Versions/A/Support/revisiond`.

## Can I disable revisiond?

- Browsing and restoring earlier versions would probably fail, and apps could not store new ones. (inferred)
- If its database folder is missing, versions seem to work but are lost when the app closes, one user reports. ([eclecticlight.co](https://eclecticlight.co/2021/09/06/troubleshooting-macos-versioning/), reported)

**`launchctl disable`** (`com.apple.revisiond`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does revisiond do?

It is started at load and kept alive by launchd, and keeps versions in a hidden, protected database on each volume, separate from the documents. It also offers a cache-delete service, which suggests that macOS can ask it to free space.

**Starts.** Kept running by launchd.

**Connected with.** File \> Revert To \> Browse All Versions, Document versions in Pages, Numbers, TextEdit and Preview, System Data in Storage settings.

**History.** Document versions arrived with OS X 10.7 Lion in 2011; the man page is dated March 11, 2011. Since Big Sur, Time Machine excludes the version store from backups.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 1.9 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 12, among them private user data (1), protected system storage (4), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.revisiond`, `com.apple.revisiond.cache-delete`.

<details><summary>All 12 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.DocumentRevisions`
- `com.apple.private.security.storage.FileProvider`
- `com.apple.private.security.storage.TimeMachine`
- `com.apple.private.security.storage.ciconia`

**Credentials and keys**

- `com.apple.keystore.device`

**Other**

- `com.apple.private.vfs.authorized-access`
- `com.apple.private.vfs.fsevents-watcher`
- `com.apple.private.vfs.open-by-id`
- `com.apple.security.enterprise-volume-access`
- `com.apple.symptom_diagnostics.report`
- `seatbelt-profiles`

</details>

## Files

- `/System/Volumes/Data/.DocumentRevisions-V100`: Version store of the Data volume. Other APFS and HFS+ volumes can have one at their root. Deleting it destroys all saved versions on that volume. ([source](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/))
- `.DocumentRevisions-V100/db-V1/db.sqlite`: Lists the saved versions. ([source](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/))
- `.DocumentRevisions-V100/.cs`: Holds the version data; its size depends partly on housekeeping. ([source](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/))
- `.DocumentRevisions-V100/LibraryStatus`: Says whether the database state can be trusted. ([source](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/))

## launchd jobs

- `com.apple.revisiond` (daemon): `/System/Library/LaunchDaemons/com.apple.revisiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [System-wide deadlock in removexattr from revisiond / APFS](https://developer.apple.com/forums/thread/819540?page=2) (developer.apple.com, 2026-03): Has the spindump and Apple's explanation of the lock order bug fixed in macOS 26.4.
2. [Managing macOS versioning and the .DocumentRevisions-V100 folder](https://eclecticlight.co/2025/09/08/managing-macos-versioning-and-the-documentrevisions-v100-folder/) (eclecticlight.co, 2025-09-08): Explains the folder layout, growth and removing versions of large documents.
3. [Rhino 7 Mac - .DocumentRevisions-V100 ChunkStorage reached 560 GB](https://discourse.mcneel.com/t/rhino-7-mac-documentrevisions-v100-chunkstorage-reached-560-gb/220925) (discourse.mcneel.com, 2026-07-16): A case on macOS 26.5.1 where deleting versions inside the app did not free space.
4. [Troubleshooting macOS versioning](https://eclecticlight.co/2021/09/06/troubleshooting-macos-versioning/) (eclecticlight.co, 2021-09-06): Shows how to test versioning and compares ways to rebuild the database, with risks.
5. [A short history of versions](https://eclecticlight.co/2024/04/04/a-short-history-of-versions/) (eclecticlight.co, 2024-04-04): Traces versions since Lion, including APFS, Time Machine and iCloud Drive changes.

## What is missing

A supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about revisiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=revisiond%3A%20&process=revisiond) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22revisiond%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
