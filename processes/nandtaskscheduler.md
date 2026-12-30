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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26; VM: macOS 27) |
| Discuss | [GitHub issues about NANDTaskScheduler](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NANDTaskScheduler%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NANDTaskScheduler%3A%20&process=NANDTaskScheduler) |

## What it does

This launchd daemon runs as root, takes no arguments and should not be launched manually, per its man page, which omits how often it runs or how it chooses data. Its entitlements cover Apple NVMe storage interfaces, the background activity scheduler and purgeable APFS extents.

**History.** First appeared in macOS 13.0, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nand_task_scheduler"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/NANDTaskScheduler`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The periodic refresh would probably not happen, which could weaken long-term data retention. (inferred)

## Why it gets busy

- A periodic refresh is running; the man page does not say how long it takes or how much data it touches. ([documented](https://manp.gs/mac/8/NANDTaskScheduler))

## What it can reach

- **Entitlements:** 10, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.AppleNVMeNamespaceDevice.allow`, `com.apple.AppleNVMeSideBar.allow`, `com.apple.duet.activityscheduler.allow`, `com.apple.nvmetunnel.allow`, `com.apple.private.apfs.purgeable.extents`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.storage.SidebarFileDispatcherService`

</details>

## launchd jobs

- `com.apple.nand_task_scheduler` (daemon): `/System/Library/LaunchDaemons/com.apple.nand_task_scheduler.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss NANDTaskScheduler

Seen it use too much CPU, or know what is missing here? [Open an issue about NANDTaskScheduler](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NANDTaskScheduler%3A%20&process=NANDTaskScheduler) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NANDTaskScheduler%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nandtaskscheduler.md)
