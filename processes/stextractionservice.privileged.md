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

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_nsurlsessiond |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Software Update |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about STExtractionService.privileged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22STExtractionService.privileged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=STExtractionService.privileged%3A%20&process=STExtractionService.privileged) |

## What it does

This XPC service in Apple's private StreamingExtractor framework starts on demand, and its entitlements cover system update and MobileAsset storage (extra content from Apple), reserved disk space and the FairPlay kernel driver. Apple does not document it, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.STExtractionService.privileged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StreamingExtractor.framework/Versions/A/XPCServices/STExtractionService.privileged.xpc/Contents/MacOS/STExtractionService.privileged`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- One user saw free disk space fall steadily while it ran, until they quit the process; the cause was never confirmed. ([reported](https://talk.macpowerusers.com/t/i-can-watch-my-free-disk-space-rapidly-disappear-whats-happening/40618))
- A macOS update or large Apple system download is probably being unpacked, which would use disk and CPU. (inferred)

## What you can do

- Open System Settings \> General \> Software Update, and let any update that is downloading or being prepared finish. **Risk:** The update uses disk space until installed. (inferred)

## What it can reach

- **Entitlements:** 9, among them protected system storage (2), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.MobileAssetDownload`, `com.apple.rootless.volume.Update`

**Kernel and hardware:** `com.apple.private.FairPlayIOKitUserClient.access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.vfs.entitled-reserve-access`, `com.apple.security.exception.mach-lookup.global-name`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [I can watch my free disk space rapidly disappear. What's happening?](https://talk.macpowerusers.com/t/i-can-watch-my-free-disk-space-rapidly-disappear-whats-happening/40618) (MPU Talk, 2025-05-05): A first-hand report of the falling disk space, with no confirmed cause.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss STExtractionService.privileged

Seen it use too much CPU, or know what is missing here? [Open an issue about STExtractionService.privileged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=STExtractionService.privileged%3A%20&process=STExtractionService.privileged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22STExtractionService.privileged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/stextractionservice.privileged.md)
