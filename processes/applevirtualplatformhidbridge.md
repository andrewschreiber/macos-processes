---
name: "AppleVirtualPlatformHIDBridge"
summary: "Creates and manages virtual input devices, on the host's behalf, inside macOS virtual machines made with Apple's Virtualization framework."
summary_basis: documented
path: "/usr/libexec/AppleVirtualPlatformHIDBridge"
kind: daemon
launchd_labels: ["com.apple.Virtualization.AppleVirtualPlatformHIDBridge"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-only
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleVirtualPlatformHIDBridge

Creates and manages virtual input devices, on the host's behalf, inside macOS virtual machines made with Apple's Virtualization framework.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_avphidbridge |
| Starts | On demand |
| Connected with | macOS guests in virtual machines, Virtualization framework |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | VMs only: it starts for the driver AppleVirtualPlatformHIDInterface, which our Macs did not have (VM: macOS 26, 27) |
| Discuss | [GitHub issues about AppleVirtualPlatformHIDBridge](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVirtualPlatformHIDBridge%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVirtualPlatformHIDBridge%3A%20&process=AppleVirtualPlatformHIDBridge) |

## What it does

This launchd daemon runs as \_avphidbridge and, per its man page, works when the virtual machine is configured with an AppleVirtualPlatformHIDBridge device. Its entitlements let it dispatch input events and name a user client for the virtual platform's HID interface; it takes no arguments, and Apple says users should not launch it manually.

**History.** First appeared in macOS 13, per the man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Virtualization.AppleVirtualPlatformHIDBridge"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AppleVirtualPlatformHIDBridge`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.7 to 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** Removed on its own from an image that already had no WindowServer. Idle CPU of all programs fell from 265% to 0.08% of one core, because the process had been retrying without pause. Keep it in any image that keeps WindowServer: it carries the keyboard and pointer of the VM.

**`launchctl disable`** (`com.apple.Virtualization.AppleVirtualPlatformHIDBridge`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- The macOS guest would probably lose the virtual input devices the host provides through this bridge; no source says which. ([inferred](https://keith.github.io/xcode-man-pages/AppleVirtualPlatformHIDBridge.8.html))

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.Virtualization.AppleVirtualPlatformHIDInterfaceUserClient`, `com.apple.private.security.message-filter`

</details>

## launchd jobs

- `com.apple.Virtualization.AppleVirtualPlatformHIDBridge` (daemon): `/System/Library/LaunchDaemons/com.apple.Virtualization.AppleVirtualPlatformHIDBridge.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AppleVirtualPlatformHIDBridge(8) man page](https://keith.github.io/xcode-man-pages/AppleVirtualPlatformHIDBridge.8.html) (keith.github.io): Web copy of Apple's man page, the only direct description found.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AppleVirtualPlatformHIDBridge

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleVirtualPlatformHIDBridge](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVirtualPlatformHIDBridge%3A%20&process=AppleVirtualPlatformHIDBridge) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVirtualPlatformHIDBridge%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applevirtualplatformhidbridge.md)
