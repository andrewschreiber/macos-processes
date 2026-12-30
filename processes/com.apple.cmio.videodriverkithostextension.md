---
name: "com.apple.cmio.videodriverkithostextension"
summary: "Probably the host connecting video capture and playback drivers built with Apple's VideoDriverKit to the Mac's camera and video system."
summary_basis: inferred
path: "/usr/libexec/com.apple.cmio.videodriverkithostextension.systemextension/Contents/MacOS/com.apple.cmio.videodriverkithostextension"
kind: daemon
launchd_labels: ["com.apple.cmio.videodriverkithostextension"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.cmio.videodriverkithostextension

Probably the host connecting video capture and playback drivers built with Apple's VideoDriverKit to the Mac's camera and video system.

macOS 26, 27 · Macs and VMs · daemon, runs as \_cmiodalassistants

[Web page with charts](https://usesour.com/docs/macos/com.apple.cmio.videodriverkithostextension)

## Why it gets busy

- Probably when an app streams video from or to a VideoDriverKit device, because Apple says the host controls the driver's input and output. ([developer.apple.com](https://developer.apple.com/documentation/videodriverkit/iouservideodriver.md), inferred)

## Is com.apple.cmio.videodriverkithostextension a virus?

The genuine com.apple.cmio.videodriverkithostextension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmio.videodriverkithostextension"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/com.apple.cmio.videodriverkithostextension.systemextension/Contents/MacOS/com.apple.cmio.videodriverkithostextension`.

## Can I disable com.apple.cmio.videodriverkithostextension?

- Probably video devices that depend on a VideoDriverKit driver would be unavailable to apps. ([developer.apple.com](https://developer.apple.com/documentation/videodriverkit.md), inferred)

## What does com.apple.cmio.videodriverkithostextension do?

Apple's VideoDriverKit documentation does not name this process; the match is inferred from its name, frameworks and entitlements, which cover DriverKit user client access, camera input and audio input. It runs as a launchd daemon under the \_cmiodalassistants account, not as the logged-in user.

**Starts.** On demand.

**Connected with.** Video capture and playback devices that use a VideoDriverKit driver.

**History.** Apple lists VideoDriverKit as available from DriverKit 27.0, but no source found says when this process first shipped.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6, among them private user data (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmio.videodriverkithostextension`.

<details><summary>All 6 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware**

- `com.apple.developer.driverkit`
- `com.apple.developer.driverkit.userclient-access`

**Other**

- `com.apple.private.cmio.extension.configuration`
- `com.apple.security.device.audio-input`
- `com.apple.security.device.camera`

</details>

## launchd jobs

- `com.apple.cmio.videodriverkithostextension` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.videodriverkithostextension.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [IOUserVideoDriver](https://developer.apple.com/documentation/videodriverkit/iouservideodriver.md) (developer.apple.com): How the host starts and stops a video driver's devices, uses its timestamps, and coordinates configuration changes.
2. [VideoDriverKit](https://developer.apple.com/documentation/videodriverkit.md) (developer.apple.com): Apple's overview of the framework and its main classes.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.cmio.videodriverkithostextension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.cmio.videodriverkithostextension%3A%20&process=com.apple.cmio.videodriverkithostextension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.cmio.videodriverkithostextension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
