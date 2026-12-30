---
name: "AppleVirtualPlatformSystemService"
summary: "Probably a helper for macOS running as a virtual machine on Apple's Virtualization framework. No public source describes its exact job."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/XPCServices/AppleVirtualPlatformSystemService.xpc/Contents/MacOS/AppleVirtualPlatformSystemService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleVirtualPlatformSystemService

Probably a helper for macOS running as a virtual machine on Apple's Virtualization framework. No public source describes its exact job.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AppleVirtualPlatformSystemService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVirtualPlatformSystemService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVirtualPlatformSystemService%3A%20&process=AppleVirtualPlatformSystemService) |

## What it does

This XPC service in Apple's private AppleVirtualPlatform framework has no launchd job of its own and no man page, and it is not known whether it also runs on a physical Mac. The virtual machine link is inferred from the framework name and a similarly named Apple daemon, AppleVirtualPlatformHIDBridge, whose man page says it manages virtual input devices in a macOS guest.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVirtualPlatform.SystemService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/XPCServices/AppleVirtualPlatformSystemService.xpc/Contents/MacOS/AppleVirtualPlatformSystemService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.hardened-process`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AppleVirtualPlatformSystemService

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleVirtualPlatformSystemService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVirtualPlatformSystemService%3A%20&process=AppleVirtualPlatformSystemService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVirtualPlatformSystemService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applevirtualplatformsystemservice.md)
