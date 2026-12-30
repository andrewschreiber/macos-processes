---
name: "com.apple.MobileSoftwareUpdate.CleanupPreparePathService"
summary: "Probably cleans up and prepares the update volume for macOS updates. One tester saw it run at each boot."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileSoftwareUpdate.framework/Versions/A/XPCServices/com.apple.MobileSoftwareUpdate.CleanupPreparePathService.xpc/Contents/MacOS/com.apple.MobileSoftwareUpdate.CleanupPreparePathService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.MobileSoftwareUpdate.CleanupPreparePathService

Probably cleans up and prepares the update volume for macOS updates. One tester saw it run at each boot.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Software Update |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.MobileSoftwareUpdate.CleanupPreparePathService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileSoftwareUpdate.CleanupPreparePathService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileSoftwareUpdate.CleanupPreparePathService%3A%20&process=com.apple.MobileSoftwareUpdate.CleanupPreparePathService) |

## What it does

An XPC service in Apple's private MobileSoftwareUpdate framework, it has entitlements for the Update volume, APFS snapshots, boot policy and update assets. A log from a Mac in 2024 shows it looking for the APFS container and the Update volume; Apple does not publish a description of it.

**History.** A process with this name was reported on iOS 13.5 in May 2020; its first macOS version is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileSoftwareUpdate.CleanupPreparePathService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileSoftwareUpdate.framework/Versions/A/XPCServices/com.apple.MobileSoftwareUpdate.CleanupPreparePathService.xpc/Contents/MacOS/com.apple.MobileSoftwareUpdate.CleanupPreparePathService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.1 to 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Update preparation or cleanup may fail. (inferred)

## Why it gets busy

- A large restore.log. At each boot it adds about 25 KB, then runs redaction patterns over the whole file. One tester measured 5 to 9 seconds of CPU time with a 1.7 MB log, in a macOS 27.2.1 guest on a phone. ([reported](https://github.com/tiann/iDroid/pull/5643))

**Normal or not?** In one macOS 27.2.1 guest, it used about 0.3 seconds of CPU time per boot without an old log, and 5 to 9 seconds with a 1.7 MB log. No physical Mac measurements were found.

## What you can do

- For macOS VM images that never install their own updates: remove the old /System/Volumes/Data/MobileSoftwareUpdate/restore.log before macOS starts. The service writes a new one; in one test this cut CPU time to 0.3 seconds per boot. **Risk:** Deletes the existing update log. Tested on one guest setup, not a physical Mac, with no measurable change in time to the desktop. ([reported](https://github.com/tiann/iDroid/pull/5643))

## What it can reach

- **Entitlements:** 20, among them protected system storage (2), security controls (2), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.install.heritable`, `com.apple.rootless.volume.Update`

**Security controls:** `com.apple.private.amfi.version-restriction`, `com.apple.private.security.bootpolicy`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.coretelephony.Identity.get`, `com.apple.itunesstored.private`, `com.apple.private.apfs.allocate_contig`, `com.apple.private.apfs.create-sealed-snapshot`, `com.apple.private.apfs.free-blocks-threshold`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.lockdown.finegrained-remove`, `com.apple.private.security.disk-device-access`, `com.apple.private.seeding.client`, `com.apple.private.vfs.snapshot`, `com.apple.security.exception.shared-preference.read-write`

</details>

## Files

- `/System/Volumes/Data/MobileSoftwareUpdate/restore.log`: Update log, reported to grow by about 25 KB per boot, with nothing that shortens it. ([source](https://github.com/tiann/iDroid/pull/5643))
- `/System/Volumes/Update/restore.log`: Log on the Update volume, opened by CleanupPreparePath in a log posted in March 2024. ([source](https://developer.apple.com/forums/thread/748403))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fwprep: remove macOS's update log at every boot](https://github.com/tiann/iDroid/pull/5643) (GitHub, 2026-12-28): CPU measurements before and after, and an alternative fix that made things worse, for people who build VM images.
2. [Update from MacOS 14.3 to 14.4 does not start](https://developer.apple.com/forums/thread/748403) (Apple Developer Forums, 2024-03): Shows its log lines during a stuck update; the high CPU there belongs to UpdateBrainService.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss com.apple.MobileSoftwareUpdate.CleanupPreparePathService

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.MobileSoftwareUpdate.CleanupPreparePathService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileSoftwareUpdate.CleanupPreparePathService%3A%20&process=com.apple.MobileSoftwareUpdate.CleanupPreparePathService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileSoftwareUpdate.CleanupPreparePathService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.mobilesoftwareupdate.cleanuppreparepathservice.md)
