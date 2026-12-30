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

| | |
|---|---|
| Kind | daemon |
| Runs as | \_cmiodalassistants |
| Starts | On demand |
| Connected with | Video capture and playback devices that use a VideoDriverKit driver |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.cmio.videodriverkithostextension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.cmio.videodriverkithostextension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.cmio.videodriverkithostextension%3A%20&process=com.apple.cmio.videodriverkithostextension) |

## What it does

Apple's VideoDriverKit documentation does not name this process; the match is inferred from its name, frameworks and entitlements, which cover DriverKit user client access, camera input and audio input. It runs as a launchd daemon under the \_cmiodalassistants account, not as the logged-in user.

**History.** Apple lists VideoDriverKit as available from DriverKit 27.0, but no source found says when this process first shipped.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmio.videodriverkithostextension"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/com.apple.cmio.videodriverkithostextension.systemextension/Contents/MacOS/com.apple.cmio.videodriverkithostextension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably video devices that depend on a VideoDriverKit driver would be unavailable to apps. ([inferred](https://developer.apple.com/documentation/videodriverkit.md))

## Why it gets busy

- Probably when an app streams video from or to a VideoDriverKit device, because Apple says the host controls the driver's input and output. ([inferred](https://developer.apple.com/documentation/videodriverkit/iouservideodriver.md))

## What it can reach

- **Entitlements:** 6, among them private user data (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmio.videodriverkithostextension`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.developer.driverkit`, `com.apple.developer.driverkit.userclient-access`

**Other:** `com.apple.private.cmio.extension.configuration`, `com.apple.security.device.audio-input`, `com.apple.security.device.camera`

</details>

## launchd jobs

- `com.apple.cmio.videodriverkithostextension` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.videodriverkithostextension.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [IOUserVideoDriver](https://developer.apple.com/documentation/videodriverkit/iouservideodriver.md) (developer.apple.com): How the host starts and stops a video driver's devices, uses its timestamps, and coordinates configuration changes.
2. [VideoDriverKit](https://developer.apple.com/documentation/videodriverkit.md) (developer.apple.com): Apple's overview of the framework and its main classes.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.cmio.videodriverkithostextension

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.cmio.videodriverkithostextension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.cmio.videodriverkithostextension%3A%20&process=com.apple.cmio.videodriverkithostextension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.cmio.videodriverkithostextension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.cmio.videodriverkithostextension.md)
