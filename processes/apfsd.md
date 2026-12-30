---
name: "apfsd"
summary: "Manages APFS volumes: encryption and decryption, automatic file defragmentation and other housekeeping."
summary_basis: documented
path: "/usr/libexec/apfsd"
kind: daemon
launchd_labels: ["com.apple.apfsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# apfsd

Manages APFS volumes: encryption and decryption, automatic file defragmentation and other housekeeping.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | APFS volumes and containers, Volume encryption and decryption, APFS defragmentation, External APFS drives |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about apfsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22apfsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=apfsd%3A%20&process=apfsd) |

## What it does

launchd starts it as root when an APFS volume is detected. Its man page does not specify the other housekeeping, but its entitlements cover APFS snapshots, reverting to a snapshot, encryption key cache eviction and restricted block devices.

**History.** The man page is dated August 8, 2017, and its description is the same in macOS Mojave and macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.apfsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/apfsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- APFS encryption and decryption would probably not start or would stall. (inferred)
- Automatic defragmentation would probably stop. (inferred)

**Supported way to turn it off.** For defragmentation only, not apfsd or its other work: diskutil apfs defragment \<container or volume device\> disable.

## Why it gets busy

- Automatic file defragmentation. One user on macOS 15.8 found the apfsd worker thread almost constantly in a defragmentation call. ([reported](https://www.insanelymac.com/forum/topic/363201-release-macos-sequoia-158/))
- A backup app that works on a second drive. One user on macOS 15.8 saw high CPU use with each backup until the drive was unmounted. ([reported](https://www.insanelymac.com/forum/topic/363201-release-macos-sequoia-158/))
- Encrypting or decrypting an APFS volume, which diskutil says may proceed in the background. ([documented](https://keith.github.io/xcode-man-pages/diskutil.8.html))

## What you can do

- If the load began with a second drive, let backups and copies finish, then unmount it and see if apfsd calms down. **Risk:** Apps and backups cannot use the drive until you remount it. Do not unplug it before it is unmounted. ([reported](https://www.insanelymac.com/forum/topic/363201-release-macos-sequoia-158/))
- Check whether defragmentation is on: diskutil apfs defragment \<volume device\> status **Risk:** None expected. This only reads the setting. ([documented](https://keith.github.io/xcode-man-pages/diskutil.8.html))
- If it is on and apfsd stays busy, turn it off: diskutil apfs defragment \<volume device\> disable **Risk:** Ends automatic defragmentation on that volume. No source confirms that this cures high CPU use. ([inferred](https://keith.github.io/xcode-man-pages/diskutil.8.html))

## What it can reach

- **Entitlements:** 10, among them protected system storage (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Cryptex`, `com.apple.rootless.datavault.metadata`, `com.apple.rootless.restricted-block-devices`

**Other:** `com.apple.private.apfs.get-graft-info`, `com.apple.private.apfs.key-cache-eviction`, `com.apple.private.apfs.omm.ctl`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.rtcreportingd`, `com.apple.private.storage.revoke-access`, `com.apple.private.vfs.snapshot`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.apfsd.plist`: The launchd job that starts apfsd, and the only file the man page lists.

## launchd jobs

- `com.apple.apfsd` (daemon): `/System/Library/LaunchDaemons/com.apple.apfsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Release\] macOS Sequoia 15.8](https://www.insanelymac.com/forum/topic/363201-release-macos-sequoia-158/) (InsanelyMac, 2026-09): A process sample points to defragmentation, and a user traced the load to a backup drive.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss apfsd

Seen it use too much CPU, or know what is missing here? [Open an issue about apfsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=apfsd%3A%20&process=apfsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22apfsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/apfsd.md)
