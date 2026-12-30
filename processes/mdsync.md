---
name: "mdsync"
summary: "Probably a Spotlight helper that scans disks and folders to keep the search index current. Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdsync"
kind: daemon
launchd_labels: ["com.apple.metadata.mds.scan"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mdsync

Probably a Spotlight helper that scans disks and folders to keep the search index current. Apple does not describe it publicly.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Spotlight, Time Machine |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about mdsync](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdsync%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdsync%3A%20&process=mdsync) |

## What it does

Part of Apple's Metadata framework, it is run as root by launchd under the job com.apple.metadata.mds.scan, a name that points to scanning for mds, the Spotlight daemon. Its entitlements cover file system event watching, volume snapshots and Time Machine backup sessions, and it links the TimeMachine framework, so its work probably includes backup disks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mdsync"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreServices.framework/Versions/A/Frameworks/Metadata.framework/Versions/A/Support/mdsync`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.metadata.mds.scan`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Spotlight results would probably be incomplete or outdated. (inferred)
- Time Machine could be affected. Apple says it needs Spotlight indexing of the backup disk to work properly, but does not name mdsync. ([inferred](https://support.apple.com/guide/mac-help/prevent-spotlight-searches-specific-folders-mchl1bb43b84/mac))

**Supported way to turn it off.** System Settings \> Spotlight \> Search Privacy excludes chosen disks and folders from Spotlight. It is not a switch for mdsync itself. Apple says indexing of a Time Machine backup disk cannot be turned off.

## Why it gets busy

- Spotlight is indexing after first setup or a software update or upgrade. Apple does not name mdsync, but it probably takes part. ([inferred](https://support.apple.com/en-us/102321))
- A Time Machine backup is running. One Apple Community user linked this to mdsync activity but did not confirm the cause. ([reported](https://web.archive.org/web/20261116194656/https://discussions.apple.com/thread/251702573), not rechecked)

**Normal or not?** Apple says Spotlight indexing can take hours or even days, depending on the amount of data, and later updates are much faster. It gives no figure for mdsync.

## What you can do

- Rebuild the index of one disk or folder. In System Settings \> Spotlight \> Search Privacy, add it, wait a few seconds, then remove it. Apple gives this for search problems, not for mdsync. **Risk:** Spotlight indexes that location again. Apple gives no time for this, but says a first index can take hours or days. ([documented](https://support.apple.com/en-us/102321))
- Add a disk or folder you do not need to search in System Settings \> Spotlight \> Search Privacy. This probably reduces the work for mdsync. **Risk:** Spotlight no longer finds files there, and you may miss update notices for some apps. Excluding the whole internal disk stops all update notices. ([inferred](https://support.apple.com/guide/mac-help/prevent-spotlight-searches-specific-folders-mchl1bb43b84/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metadata.mds.scan`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.backupd.session`, `com.apple.private.vfs.fsevents-watcher`, `com.apple.private.vfs.snapshot`, `com.apple.security.hardened-process.vfs.resolve-flags`

</details>

## Files

- `/.Spotlight-V100`: Hidden folder at the top of each volume that holds the Spotlight index. The source ties it to mds and its helpers, not to mdsync by name. ([source](https://eclecticlight.co/2025/07/30/a-deeper-dive-into-spotlight-indexes/))

## launchd jobs

- `com.apple.metadata.mds.scan` (daemon): `/System/Library/LaunchDaemons/com.apple.metadata.mds.scan.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What it connects to

## Discuss mdsync

Seen it use too much CPU, or know what is missing here? [Open an issue about mdsync](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mdsync%3A%20&process=mdsync) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mdsync%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mdsync.md)
