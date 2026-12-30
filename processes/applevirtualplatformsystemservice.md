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

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/applevirtualplatformsystemservice)

## Is AppleVirtualPlatformSystemService a virus?

The genuine AppleVirtualPlatformSystemService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVirtualPlatform.SystemService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/XPCServices/AppleVirtualPlatformSystemService.xpc/Contents/MacOS/AppleVirtualPlatformSystemService`.

## What does AppleVirtualPlatformSystemService do?

This XPC service in Apple's private AppleVirtualPlatform framework has no launchd job of its own and no man page, and it is not known whether it also runs on a physical Mac. The virtual machine link is inferred from the framework name and a similarly named Apple daemon, AppleVirtualPlatformHIDBridge, whose man page says it manages virtual input devices in a macOS guest.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.security.hardened-process`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AppleVirtualPlatformSystemService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleVirtualPlatformSystemService%3A%20&process=AppleVirtualPlatformSystemService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleVirtualPlatformSystemService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
