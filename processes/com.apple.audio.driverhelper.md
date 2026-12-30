---
name: "com.apple.audio.DriverHelper"
summary: "Probably a Core Audio helper that checks audio driver plug-ins and reports which system services they need through the sandbox."
summary_basis: inferred
path: "/System/Library/Frameworks/CoreAudio.framework/Versions/A/XPCServices/com.apple.audio.DriverHelper.xpc/Contents/MacOS/com.apple.audio.DriverHelper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.audio.DriverHelper

Probably a Core Audio helper that checks audio driver plug-ins and reports which system services they need through the sandbox.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_coreaudiod |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Sound output and input, Third-party audio drivers (HAL plug-ins), AirPlay audio |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.audio.DriverHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.audio.DriverHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.audio.DriverHelper%3A%20&process=com.apple.audio.DriverHelper) |

## What it does

It is an XPC service inside Apple's CoreAudio framework, so it runs on request and has no launchd job; no Apple document describing it was found. A 2017 log names the AirPlay.driver and InstantOn.driver plug-ins and the Mach services each needed, and its only entitlement, for a protected storage class named AudioSettings, suggests that it works with protected audio settings.

**History.** It has existed since at least September 2017, when it appeared in a log posted by a macOS High Sierra beta user.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.DriverHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreAudio.framework/Versions/A/XPCServices/com.apple.audio.DriverHelper.xpc/Contents/MacOS/com.apple.audio.DriverHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What you can do

- If sound fails and this process's log lines name a third-party plug-in, uninstall the app that installed it. In 2017, several users got sound back by removing Airfoil or its InstantOn driver from /Library/Audio/Plug-Ins/HAL. **Risk:** The app loses its audio features until reinstalled. Being named in the log does not prove the plug-in is at fault. ([reported](https://developer.apple.com/forums/thread/86582))

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.AudioSettings`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Coreaudio issues High Sierra](https://developer.apple.com/forums/thread/86582) (Apple Developer Forums, 2017-09): Shows its log messages about plug-ins and a no-sound problem that several users fixed by removing a driver.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss com.apple.audio.DriverHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.audio.DriverHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.audio.DriverHelper%3A%20&process=com.apple.audio.DriverHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.audio.DriverHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.audio.driverhelper.md)
