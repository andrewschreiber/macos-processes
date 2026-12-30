---
name: "STExtractionService.privileged"
summary: "Probably unpacks macOS updates and other Apple system downloads as they arrive, with access to protected system storage."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/StreamingExtractor.framework/Versions/A/XPCServices/STExtractionService.privileged.xpc/Contents/MacOS/STExtractionService.privileged"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# STExtractionService.privileged

Probably unpacks macOS updates and other Apple system downloads as they arrive, with access to protected system storage.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_nsurlsessiond

[Web page with charts](https://usesour.com/docs/macos/stextractionservice.privileged)

## Why is STExtractionService.privileged using so much CPU?

- One user saw free disk space fall steadily while it ran, until they quit the process; the cause was never confirmed. ([talk.macpowerusers.com](https://talk.macpowerusers.com/t/i-can-watch-my-free-disk-space-rapidly-disappear-whats-happening/40618), reported)
- A macOS update or large Apple system download is probably being unpacked, which would use disk and CPU. (inferred)

## What you can do

- Open System Settings \> General \> Software Update, and let any update that is downloading or being prepared finish. **Risk:** The update uses disk space until installed. (inferred)

## Is STExtractionService.privileged a virus?

The genuine STExtractionService.privileged is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.STExtractionService.privileged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StreamingExtractor.framework/Versions/A/XPCServices/STExtractionService.privileged.xpc/Contents/MacOS/STExtractionService.privileged`.

## What does STExtractionService.privileged do?

This XPC service in Apple's private StreamingExtractor framework starts on demand, and its entitlements cover system update and MobileAsset storage (extra content from Apple), reserved disk space and the FairPlay kernel driver. Apple does not document it, so its exact job is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Software Update.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 9, among them protected system storage (2), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.MobileAssetDownload`
- `com.apple.rootless.volume.Update`

**Kernel and hardware**

- `com.apple.private.FairPlayIOKitUserClient.access`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.vfs.entitled-reserve-access`
- `com.apple.security.exception.mach-lookup.global-name`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [I can watch my free disk space rapidly disappear. What's happening?](https://talk.macpowerusers.com/t/i-can-watch-my-free-disk-space-rapidly-disappear-whats-happening/40618) (MPU Talk, 2025-05-05): A first-hand report of the falling disk space, with no confirmed cause.

## What is missing

How to tell normal work from a problem, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about STExtractionService.privileged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=STExtractionService.privileged%3A%20&process=STExtractionService.privileged) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22STExtractionService.privileged%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
