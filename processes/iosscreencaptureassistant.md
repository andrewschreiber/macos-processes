---
name: "iOSScreenCaptureAssistant"
summary: "Lets Mac apps, several at once if needed, capture audio and video from a connected iPhone or iPad."
summary_basis: documented
path: "/System/Library/Frameworks/CoreMediaIO.framework/Resources/iOSScreenCapture.plugin/Contents/Resources/iOSScreenCaptureAssistant"
kind: daemon
launchd_labels: ["com.apple.cmio.iOSScreenCaptureAssistant"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# iOSScreenCaptureAssistant

Lets Mac apps, several at once if needed, capture audio and video from a connected iPhone or iPad.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | QuickTime Player: New Movie Recording with a connected iPhone or iPad as the camera, Third-party Mac apps that record a USB-connected iPhone or iPad screen |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about iOSScreenCaptureAssistant](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iOSScreenCaptureAssistant%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iOSScreenCaptureAssistant%3A%20&process=iOSScreenCaptureAssistant) |

## What it does

This root daemon, run by launchd, helps a CoreMediaIO plug-in that offers iOS devices as capture sources through AVFoundation. A developer on Apple's forums says apps must first opt in through CoreMediaIO, and devices take a moment to appear.

**History.** The man page is dated November 11, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.iOSScreenCaptureAssistant"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMediaIO.framework/Resources/iOSScreenCapture.plugin/Contents/Resources/iOSScreenCaptureAssistant`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.cmio.iOSScreenCaptureAssistant`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably, Mac apps, including QuickTime Player, could not capture a connected device's screen or audio. (inferred)

## Why it gets busy

- Probably active while an app such as QuickTime Player records or previews a connected device. (inferred)

## What it can reach

- **Entitlements:** 24, among them private user data (1), credentials and keys (1), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmio.iOSScreenCaptureAssistant`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Other:** `FairPlay-Classic-Client`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.airplay.receiverservices`, `com.apple.airplay.sender.xpc`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.coremedia.valeria.allow`, `com.apple.private.rtcreportingd`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.systemstatus.publisher.domains`, `com.apple.timed`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.manager-access`, `com.apple.wlan.authentication`

</details>

## Files

- `/private/tmp and its own preference domain under /var/root`: A developer who examined it on macOS 27.2.1 reports that its sandbox allows writing only here. ([source](https://github.com/callstack/agent-device/issues/5199))

## launchd jobs

- `com.apple.cmio.iOSScreenCaptureAssistant` (daemon): `/System/Library/LaunchDaemons/com.apple.cmio.iOSScreenCaptureAssistant.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iOS devices: record a USB-connected iPhone through CoreMediaIO screen capture (7.5 fps → 55+ fps)](https://github.com/callstack/agent-device/issues/5199) (GitHub, 2026-11-29): Tests USB iPhone capture, including two recorders swapping phones and the camera permission needed.
2. [What is the programmatic way to capture screen from a connected iOS device to the Mac?](https://developer.apple.com/forums/thread/759245) (Apple Developer Forums, 2024-07): Shows the CoreMediaIO opt-in an app needs before connected iOS devices appear as capture sources.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss iOSScreenCaptureAssistant

Seen it use too much CPU, or know what is missing here? [Open an issue about iOSScreenCaptureAssistant](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iOSScreenCaptureAssistant%3A%20&process=iOSScreenCaptureAssistant) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iOSScreenCaptureAssistant%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/iosscreencaptureassistant.md)
