---
name: "userfsd"
summary: "Manages file systems that run in user space and loads UVFSService, which reads external drives in formats like FAT and exFAT."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/UserFS.framework/userfsd"
kind: daemon
launchd_labels: ["com.apple.filesystems.userfsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# userfsd

Manages file systems that run in user space and loads UVFSService, which reads external drives in formats like FAT and exFAT.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | External USB drives and memory cards, FAT and exFAT volumes, Mounting volumes in Finder and Disk Utility |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about userfsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userfsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userfsd%3A%20&process=userfsd) |

## What it does

This launchd daemon runs as root; in macOS Ventura, UVFSService loaded "livefiles" plug-ins for FAT, exFAT and NTFS, and mount showed such volumes as type "lifs". Newer macOS versions also have FSKit, and we found no source that says which formats still go through userfsd in macOS 27.

**History.** A June 2022 article described userfsd and UVFSService in macOS Ventura. Apple's macOS Sonoma release notes, as quoted by Michael Tsai, describe file system services that run in user space instead of as kernel extensions.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.userfsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserFS.framework/userfsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Volumes that depend on user-space plug-ins, including FAT and exFAT drives on macOS Ventura, would probably not mount or would stop responding. ([inferred](https://threedots.ovh/blog/2022/06/quick-look-at-user-mode-file-systems-on-macos-ventura/))

## Why it gets busy

- An external SSD is connected. One user reported constant reads, up to 2 TB per day, and could not tell whether userfsd or Spotlight was the cause. ([reported](https://web.archive.org/web/20261120123240/https://discussions.apple.com/thread/256160624), not rechecked)
- An exFAT drive freezes during heavy use, such as a backup. A restic user saw UVFSService, not userfsd itself, at 100% CPU. ([reported](https://forum.restic.net/t/mac-issues-with-exfat-external-hard-drive/8673))

## What you can do

- If an exFAT drive hangs and UVFSService stays at high CPU, restart the Mac. One user who could not eject the drive ended the hang by force-quitting UVFSService in Activity Monitor. **Risk:** Force-quitting unmounts the drive, and the user had to restart to mount it again. Data still being written may be lost. ([reported](https://forum.restic.net/t/mac-issues-with-exfat-external-hard-drive/8673))

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.
- **Mach services:** `com.apple.filesystems.localLiveFiles`, `com.apple.filesystems.userfsd`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.fileprovider.enumerate`, `com.apple.private.LiveFS.connection`, `com.apple.private.allow-external-storage`, `com.apple.private.userfsd.UVFSService`, `com.apple.private.xpc.launchd.storage-mounter`, `com.apple.security.exception.mach-lookup.global-name`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.filesystems.userfsd` (daemon): `/System/Library/LaunchDaemons/com.apple.filesystems.userfsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Quick look at user mode file systems on macOS Ventura](https://threedots.ovh/blog/2022/06/quick-look-at-user-mode-file-systems-on-macos-ventura/) (threedots.ovh, 2022-06-09): Shows how userfsd, UVFSService and the plug-ins fit together, with command output and entitlements.
2. [Mac issues with ExFAT external hard drive](https://forum.restic.net/t/mac-issues-with-exfat-external-hard-drive/8673) (forum.restic.net, 2024-11-05): Ties exFAT hangs during backups to UVFSService.
3. [macOS 14 Sonoma vs. exFAT](https://mjtsai.com/blog/2024/04/17/macos-14-sonoma-vs-exfat/) (mjtsai.com, 2024-04-17): Quotes Apple's release note and collects reports of exFAT mounting trouble in Sonoma.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss userfsd

Seen it use too much CPU, or know what is missing here? [Open an issue about userfsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userfsd%3A%20&process=userfsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userfsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/userfsd.md)
