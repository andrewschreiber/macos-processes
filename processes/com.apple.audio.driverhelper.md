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

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_coreaudiod

[Web page with charts](https://usesour.com/docs/macos/com.apple.audio.driverhelper)

## What you can do

- If sound fails and this process's log lines name a third-party plug-in, uninstall the app that installed it. In 2017, several users got sound back by removing Airfoil or its InstantOn driver from /Library/Audio/Plug-Ins/HAL. **Risk:** The app loses its audio features until reinstalled. Being named in the log does not prove the plug-in is at fault. ([developer.apple.com](https://developer.apple.com/forums/thread/86582), reported)

## Is com.apple.audio.DriverHelper a virus?

The genuine com.apple.audio.DriverHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.DriverHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreAudio.framework/Versions/A/XPCServices/com.apple.audio.DriverHelper.xpc/Contents/MacOS/com.apple.audio.DriverHelper`.

## What does com.apple.audio.DriverHelper do?

It is an XPC service inside Apple's CoreAudio framework, so it runs on request and has no launchd job; no Apple document describing it was found. A 2017 log names the AirPlay.driver and InstantOn.driver plug-ins and the Mach services each needed, and its only entitlement, for a protected storage class named AudioSettings, suggests that it works with protected audio settings.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Sound output and input, Third-party audio drivers (HAL plug-ins), AirPlay audio.

**History.** It has existed since at least September 2017, when it appeared in a log posted by a macOS High Sierra beta user.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Protected system storage**

- `com.apple.rootless.storage.AudioSettings`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Coreaudio issues High Sierra](https://developer.apple.com/forums/thread/86582) (Apple Developer Forums, 2017-09): Shows its log messages about plug-ins and a no-sound problem that several users fixed by removing a driver.

## What is missing

Why it gets busy, how to tell normal work from a problem, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.audio.DriverHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.audio.DriverHelper%3A%20&process=com.apple.audio.DriverHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.audio.DriverHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
