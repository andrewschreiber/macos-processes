---
name: "usbaudiod"
summary: "Apple's built-in USB audio driver, which lets Core Audio find, control and stream sound with standard USB audio devices."
summary_basis: documented
path: "/System/Library/Audio/Plug-Ins/usbaudio.bundle/Contents/MacOS/usbaudiod"
kind: daemon
launchd_labels: ["com.apple.usbaudiod"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbaudiod

Apple's built-in USB audio driver, which lets Core Audio find, control and stream sound with standard USB audio devices.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_coreaudiod |
| Starts | On demand |
| Connected with | USB headsets and microphones, USB DACs and speakers, USB audio interfaces, Audio MIDI Setup, System Settings \> Sound |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about usbaudiod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbaudiod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbaudiod%3A%20&process=usbaudiod) |

## What it does

launchd runs it as a system daemon under the \_coreaudiod account for devices that follow the USB Implementers Forum's USB Audio Device Class definitions; its man page says it takes no arguments and users should not launch it manually. On macOS 26, the IO Registry shows usbaudiod for a USB audio device where older systems showed AppleUSBAudioEngine.

**History.** The man page says it first appeared in macOS 15.0 and iOS 18.0. A reply on Apple's developer forums says macOS 26 supports USB audio class devices in a user space driver, no longer a kernel extension based on IOAudioFamily.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbaudiod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Audio/Plug-Ins/usbaudio.bundle/Contents/MacOS/usbaudiod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.usbaudiod`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- USB audio devices that rely on Apple's driver would probably stop working as sound inputs and outputs. ([inferred](https://keith.github.io/xcode-man-pages/usbaudiod.8.html))

## Why it gets busy

- Probably busiest while a USB audio device is playing or recording. ([inferred](https://keith.github.io/xcode-man-pages/usbaudiod.8.html))

## What you can do

- If USB sound crackles, change the device's sample rate or format in Audio MIDI Setup, for example between 48 kHz and 44.1 kHz. **Risk:** Short gap in sound; users describe the relief as temporary, and the new rate may not match your project. ([reported](https://web.archive.org/web/20261114031142/https://discussions.apple.com/thread/256140785), not rechecked)
- If a USB device goes silent but still shows as connected, switch sound output to the built-in speakers and back. **Risk:** Sound briefly plays from the built-in speakers. The silence can return, often within minutes. ([reported](https://github.com/ilmimris/usb-audio-guard))
- Connect the audio device directly to the Mac, not through a USB hub or a monitor's built-in hub. **Risk:** Uses a port on the Mac; unplugging interrupts playback or recording. ([reported](https://community.adobe.com/bug-reports-728/audio-dropping-out-completely-when-using-usb-audio-interface-1555903))

## What it can reach

- **Entitlements:** 3, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usbaudiod`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.kernel.work-interval`

**Other:** `com.apple.private.audio.driver.extrinsic.registration`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.usbaudiod` (daemon): `/System/Library/LaunchDaemons/com.apple.usbaudiod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Convert CoreAudio AudioObjectID to IOUSB LocationID](https://developer.apple.com/forums/thread/801522) (Apple Developer Forums): Explains the user space driver move and how apps can still match audio devices to USB devices.
2. [USB DAC stays on "No sound" during playback on macOS (Issue \#94)](https://github.com/0xdoublesharp/gnarlyr/issues/94) (GitHub, 2026-12-02): Traces a usbaudiod log error to a device's feedback polling interval and shows the firmware change that restored playback.
3. [usb-audio-guard](https://github.com/ilmimris/usb-audio-guard) (GitHub): Lists usbaudiod log errors for silent audio behind hubs and KVM switches, with a read-only log check.
4. [Audio glitches on Mac after macOS Tahoe update](https://web.archive.org/web/20261114031142/https://discussions.apple.com/thread/256140785) (Apple Community, archived copy): Long thread with the same message, matching coreaudiod log events and temporary workarounds.
5. [MacBook M1 Pro with USB headphones crackling on Zoom Call after macOS Tahoe upgrade](https://web.archive.org/web/20261114015805/https://discussions.apple.com/thread/256194101) (Apple Community, archived copy): Ties crackling during calls on macOS 26.1 to a repeating usbaudiod timestamp message.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss usbaudiod

Seen it use too much CPU, or know what is missing here? [Open an issue about usbaudiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbaudiod%3A%20&process=usbaudiod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbaudiod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usbaudiod.md)
