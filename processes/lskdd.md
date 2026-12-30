---
name: "lskdd"
summary: "Handles FairPlay Streaming keys for playing copy-protected streams, according to developers who examined it; Apple does not describe it publicly."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreLSKD.framework/Versions/A/lskdd"
kind: daemon
launchd_labels: ["com.apple.lskdd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# lskdd

Handles FairPlay Streaming keys for playing copy-protected streams, according to developers who examined it; Apple does not describe it publicly.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_fpsd |
| Starts | On demand |
| Connected with | Copy-protected video streaming in Safari, Apple Music streaming over HLS, HLS video playback |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about lskdd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lskdd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lskdd%3A%20&process=lskdd) |

## What it does

It is a system daemon in Apple's private CoreLSKD framework and runs as the hidden user \_fpsd. Its entitlements cover FairPlay, the keystore and device activation. A WebKit bug report from 2020 groups it with media-related services that web content could reach. Developers porting macOS to other hardware report that Apple's HLS streaming player also asks for it, even for some streams without copy protection.

**History.** It existed by November 2020, when a WebKit change adjusted the Mac web content process's access to com.apple.lskdd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.lskdd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreLSKD.framework/Versions/A/lskdd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 320 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably copy-protected streaming that needs FairPlay keys. Nobody in the report had tested it. ([reported](https://github.com/Cam396/ProjectMalum/issues/45))
- Apple Music streaming can stall at 0:00 when lskdd cannot get a key request made, as seen on non-Apple hardware with the device activation service turned off. ([reported](https://github.com/yzddmr6/onepluspad-2pro-macos/pull/1053))

## Why it gets busy

- On non-Apple hardware it can exit with code 92 right after each start; launchd restarts it about every 10 seconds, and one user saw a short stutter each time. ([reported](https://github.com/Cam396/ProjectMalum/issues/45))

## What you can do

- To check for a restart loop, run: sudo launchctl print system/com.apple.lskdd. Check the number of runs and last exit code; one affected machine showed 209 and 92. **Risk:** None; it only reads the job's state. ([reported](https://github.com/Cam396/ProjectMalum/issues/45))
- On non-Apple hardware with the exit code 92 loop, one user stopped the stutter by turning off the com.apple.lskdd job with launchctl. To undo it, run: sudo launchctl enable system/com.apple.lskdd, then reboot. **Risk:** Probably breaks copy-protected streaming. On the Raspberry Pi 5 in this report, that was not expected to work either way, and nobody had tested it. Not reported on a Mac. ([reported](https://github.com/Cam396/ProjectMalum/issues/45))

## What it can reach

- **Entitlements:** 21, among them protected system storage (2), credentials and keys (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.lskdd`, `com.apple.lskdd.xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.fpsd`, `com.apple.rootless.storage.fpsd`

**Credentials and keys:** `com.apple.keystore.fairplay`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.private.FairPlayIOKitUserClient.access`, `com.apple.security.iokit-user-client-class`

**Other:** `AvpFairPlayUserClient.access`, `MachServices`, `application-identifier`, `com.apple.MobileAsset.KextDenyList`, `com.apple.fp.receipt`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.fpsd.client`, `com.apple.private.lasecureio.bridge.allow`, `com.apple.private.lasecureio.remote`, `com.apple.private.lskdbosd.access`, `com.apple.security.system-group-containers`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.lskdd` (daemon): `/System/Library/LaunchDaemons/com.apple.lskdd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [image: disable Apple Music HLS streaming via noHLS preference](https://github.com/yzddmr6/onepluspad-2pro-macos/pull/1053) (GitHub, 2026-12-28): Traces an Apple Music stall through lskdd to device activation, with error codes.
2. [lskdd (FairPlay) fails and restarts every 10 seconds, causing a small stutter each time](https://github.com/Cam396/ProjectMalum/issues/45) (GitHub, 2026-12-22): Ties the restart loop to window stutter on macOS 27.2.1, with launchd output and an undo step.
3. [fwprep: disable com.apple.lskdd so HLS does not wedge mediaplaybackd](https://github.com/tiann/iDroid/pull/2733) (GitHub, 2026-12-16): Describes an exit code 92 crash loop on Android hardware that hung HLS video, such as on Twitter/X.
4. [\[macOS\] Issue sandbox extension to the WebContent process for com.apple.lskdd](https://bugs.webkit.org/show_bug.cgi?id=218920) (WebKit Bugzilla, 2020-11-13): Shows WebKit treats it as a media service and planned to limit web content's access.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss lskdd

Seen it use too much CPU, or know what is missing here? [Open an issue about lskdd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lskdd%3A%20&process=lskdd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lskdd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/lskdd.md)
