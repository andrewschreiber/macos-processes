---
name: "NANDTaskScheduler"
summary: "Periodically refreshes data on the Mac's NAND flash storage to improve long-term retention."
summary_basis: documented
path: "/usr/libexec/NANDTaskScheduler"
kind: daemon
launchd_labels: ["com.apple.nand_task_scheduler"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NANDTaskScheduler

Periodically refreshes data on the Mac's NAND flash storage to improve long-term retention.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/nandtaskscheduler)

## Why it gets busy

- A periodic refresh is running; the man page does not say how long it takes or how much data it touches. ([manp.gs](https://manp.gs/mac/8/NANDTaskScheduler), documented)

## Is NANDTaskScheduler a virus?

The genuine NANDTaskScheduler is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.nand_task_scheduler"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/NANDTaskScheduler`.

## Can I disable NANDTaskScheduler?

- The periodic refresh would probably not happen, which could weaken long-term data retention. (inferred)

## What does NANDTaskScheduler do?

This launchd daemon runs as root, takes no arguments and should not be launched manually, per its man page, which omits how often it runs or how it chooses data. Its entitlements cover Apple NVMe storage interfaces, the background activity scheduler and purgeable APFS extents.

**Starts.** On demand.

**History.** First appeared in macOS 13.0, per its man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26; VM: macOS 27)

## What it can reach

- **Entitlements:** 10, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.AppleNVMeEAN.allow`
- `com.apple.AppleNVMeNamespaceDevice.allow`
- `com.apple.AppleNVMeSideBar.allow`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.nvmetunnel.allow`
- `com.apple.private.apfs.purgeable.extents`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.storage.SidebarFileDispatcherService`

</details>

## launchd jobs

- `com.apple.nand_task_scheduler` (daemon): `/System/Library/LaunchDaemons/com.apple.nand_task_scheduler.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about NANDTaskScheduler](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NANDTaskScheduler%3A%20&process=NANDTaskScheduler) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NANDTaskScheduler%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
