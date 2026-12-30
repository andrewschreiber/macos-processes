---
name: "VDCAssistant"
summary: "Captures video from some Apple FaceTime cameras and external USB webcams, and lets several apps share one camera."
summary_basis: documented
path: "/System/Library/Frameworks/CoreMediaIO.framework/Resources/VDC.plugin/Contents/Resources/VDCAssistant"
kind: daemon
launchd_labels: ["com.apple.cmio.VDCAssistant"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# VDCAssistant

Captures video from some Apple FaceTime cameras and external USB webcams, and lets several apps share one camera.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_cmiodalassistants |
| Starts | On demand |
| Connected with | FaceTime, Photo Booth, Video call apps, USB webcams, OBS and other video capture apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about VDCAssistant](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VDCAssistant%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VDCAssistant%3A%20&process=VDCAssistant) |

## What it does

It is the helper for a CoreMediaIO Device Abstraction Layer plug-in, VDC.plugin, which apps reach through AVFoundation, and launchd runs it as a daemon under the \_cmiodalassistants account. Its man page says it covers only some camera models, and Apple provides a separate extension for standard USB video class cameras.

**History.** In 2021, a tester of a USB webcam project saw VDCAssistant handle the camera in some configurations and Apple's uvcassistantextension in others. Apple deprecated DAL plug-ins in macOS 12.3 in favor of camera extensions, but VDCAssistant is still present in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.VDCAssistant"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMediaIO.framework/Resources/VDC.plugin/Contents/Resources/VDCAssistant`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.cmio.VDCAssistant`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Video capture from the cameras it serves, and sharing one between apps. (documented)
- On macOS 10.14, an OBS user saw external cameras disappear for about a minute after killing it, until it restarted. ([reported](https://obsproject.com/forum/threads/vdcassistant-and-obs.123991/))

## Why it gets busy

- Probably when apps capture video from a camera it serves. (inferred)

## What you can do

- If apps report no camera, quit all apps that use it, then run: sudo killall VDCAssistant. Users report that it restarts by itself. **Risk:** Stops video capture through this process. Users say the problem can return. May not help if another process handles your camera. ([reported](https://web.archive.org/web/20261116195045/https://discussions.apple.com/thread/252707066), not rechecked)

## What it can reach

- **Entitlements:** 4, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.VDCAssistant.control`, `com.apple.cmio.VDCAssistant`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.ibridge.control`, `com.apple.systemstatus.publisher.domains`

</details>

## Management profile keys

- `allowCamera`: When false in a Restrictions profile (com.apple.applicationaccess), disables the camera, not this process by name. Requires macOS 10.11 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.cmio.VDCAssistant` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.VDCAssistant.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [No webcam is detected after updating to macOS 12.0.1](https://github.com/showmewebcam/showmewebcam/issues/164) (GitHub, 2021-10-27): Logs and a confirmed fix for a USB webcam that Monterey rejected, with two Apple camera processes at work.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss VDCAssistant

Seen it use too much CPU, or know what is missing here? [Open an issue about VDCAssistant](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VDCAssistant%3A%20&process=VDCAssistant) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VDCAssistant%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/vdcassistant.md)
