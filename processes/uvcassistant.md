---
name: "UVCAssistant"
summary: "Apple's camera extension that delivers video from USB Video Class (UVC) webcams and capture cards to Mac apps."
summary_basis: documented
path: "/System/Library/Frameworks/CoreMediaIO.framework/Versions/A/Resources/UVCAssistant.systemextension/Contents/MacOS/UVCAssistant"
kind: daemon
launchd_labels: ["com.apple.cmio.uvcassistantextension"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UVCAssistant

Apple's camera extension that delivers video from USB Video Class (UVC) webcams and capture cards to Mac apps.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_cmiodalassistants |
| Starts | On demand |
| Connected with | USB webcams, USB video capture cards, Camera input in video call and recording apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UVCAssistant](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UVCAssistant%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UVCAssistant%3A%20&process=UVCAssistant) |

## What it does

This system extension inside the CoreMediaIO framework is run by launchd as a daemon under the \_cmiodalassistants account. Apple says each camera extension has its own daemon, and a proxy service named registerassistantservice sits between it and apps to enforce camera permission.

**History.** User reports name it from macOS 12 Monterey, in late 2021, when one OBS user called it a new process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmio.uvcassistantextension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMediaIO.framework/Versions/A/Resources/UVCAssistant.systemextension/Contents/MacOS/UVCAssistant`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.cmio.uvcassistantextension`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- USB cameras and capture cards that rely on it would probably give no video to apps. ([inferred](https://developer.apple.com/videos/play/wwdc2022-10022))
- A user who force-killed it to turn a camera off reported that the camera could not be turned on again until a reboot. ([reported](https://developer.apple.com/forums/thread/699339), not rechecked)

## Why it gets busy

- An app shows or records USB capture card video. OBS users report high CPU use with the Elgato HD60 S+, Cam Link 4K and a GC553G2 card. ([reported](https://obsproject.com/forum/threads/95-cpu-usage-on-mac-with-elgato-hd60s.149845/latest))
- A device streams uncompressed high-resolution video, such as 4K NV12 or YUY2. One developer measured much more CPU use than with MJPEG, and more again with two cards. ([reported](https://developer.apple.com/forums/thread/867343))

**Normal or not?** CPU use is normal while a USB camera or capture card is streaming. In one developer's test on macOS 27.3.1, uncompressed 4K cost several times more than MJPEG.

## What you can do

- Remove the capture source or close the app when you do not need it. An OBS user saw the load end after removing the source. **Risk:** No video input until you add it again. ([reported](https://obsproject.com/forum/threads/95-cpu-usage-on-mac-with-elgato-hd60s.149845/latest))
- If the app and device allow it, choose MJPEG instead of uncompressed 4K, which will probably use less CPU. **Risk:** Image quality can drop. ([inferred](https://developer.apple.com/forums/thread/867343))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 8, among them private user data (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmio.uvcassistantextension`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`, `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.ibridge.control`, `com.apple.modelmanager.assertion`, `com.apple.private.cmio.extension.configuration`, `com.apple.systemstatus.publisher.domains`

</details>

## launchd jobs

- `com.apple.cmio.uvcassistantextension` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.uvcassistantextension.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [UVCAssistant caps 10 Gb/s UVC Bulk capture at ~477-540 MB/s (38-43 fps on 4K60 NV12)](https://developer.apple.com/forums/thread/867343) (Apple Developer Forums, 2026): Measurements by format and USB controller, a Linux comparison, and a suspected cause. No reply from Apple when read.
2. [Mac - Accessing an Orbbec Femto Mega requires sudo](https://github.com/orbbec/OrbbecSDK_v2/issues/124) (GitHub, 2025-12-15): Why software that needs direct USB access to a camera can fail, with the vendor's reply.
3. [No webcam is detected after updating to macOS 12.0.1](https://github.com/showmewebcam/showmewebcam/issues/164) (GitHub, 2021-10-27): Logs for a rejected DIY webcam, and the firmware change that restored detection.
4. [Built-in USB webcam is detected by macOS Tahoe, but Photo Booth displays a black preview](https://github.com/steelbrain/reims-vgpu/issues/156) (GitHub, 2026-11-15): Stream setup logs for a webcam passed through to a macOS virtual machine.
5. [95% CPU usage on MAC with Elgato HD60s+](https://obsproject.com/forum/threads/95-cpu-usage-on-mac-with-elgato-hd60s.149845/latest) (OBS Forums, 2021-11-02): Several capture card owners describe the CPU load, up to macOS 14. No confirmed fix.

## Not known yet

- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss UVCAssistant

Seen it use too much CPU, or know what is missing here? [Open an issue about UVCAssistant](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UVCAssistant%3A%20&process=UVCAssistant) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UVCAssistant%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uvcassistant.md)
