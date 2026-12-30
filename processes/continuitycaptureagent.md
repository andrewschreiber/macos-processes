---
name: "ContinuityCaptureAgent"
summary: "Finds your iPhone and offers it to Mac apps as a camera for Continuity Camera."
summary_basis: reported
path: "/usr/libexec/ContinuityCaptureAgent"
kind: agent
launchd_labels: ["com.apple.cmio.ContinuityCaptureAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContinuityCaptureAgent

Finds your iPhone and offers it to Mac apps as a camera for Continuity Camera.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Continuity Camera, iPhone as a webcam, FaceTime, Photo Booth |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ContinuityCaptureAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContinuityCaptureAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContinuityCaptureAgent%3A%20&process=ContinuityCaptureAgent) |

## What it does

This launchd agent runs as the logged-in user, uses frameworks including CoreMediaIO (Apple's camera device layer) and Rapport, and registers a service for Continuity Camera notifications. Logs posted by a macOS 27 user show it detecting a nearby iPhone, then deciding whether to publish it.

**History.** Apple requires at least macOS Ventura 13 to use an iPhone as a webcam. A December 2022 GitHub report names this process on a macOS 13.1 beta.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cmio.ContinuityCaptureAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ContinuityCaptureAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Using an iPhone as a Mac camera or microphone probably stops working. (inferred)
- Desk View probably stops working, because it needs the iPhone as a webcam. ([inferred](https://support.apple.com/guide/mac-help/mchl77879b8a/mac))

**Supported way to turn it off.** On the iPhone: Settings \> General \> AirPlay & Continuity (AirPlay & Handoff on some versions) \> Continuity Camera off.

## Why it gets busy

- An app such as Photo Booth uses the camera. One macOS 13.1 beta user with an unsupported GPU said the agent kept running after Photo Booth closed. ([reported](https://github.com/acidanthera/RestrictEvents/pull/11))
- Continuity Camera is on. One author saw a sudden CPU rise that dropped after turning it off. ([reported](https://ihowto.tips/en/macos/continuitycaptureagent-consuma-multe-resurse-cpu.html))

## What you can do

- If the iPhone camera shows a black screen or does not connect, set ContinuityCaptureAgent to Allow incoming connections in System Settings \> Network \> Firewall \> Options. **Risk:** Lets other devices on the network reach this process. ([reported](https://web.archive.org/web/20261119071240/https://discussions.apple.com/thread/256081839), not rechecked)
- If wireless use fails, stop AirPlay and Sidecar on the Mac, or connect the iPhone by USB and trust the Mac. **Risk:** Ends current AirPlay or Sidecar sessions. ([documented](https://support.apple.com/102546))
- If the agent stays busy and you do not use Continuity Camera, try turning it off. **Risk:** The Mac cannot use the iPhone as a camera while it is off. ([reported](https://ihowto.tips/en/macos/continuitycaptureagent-consuma-multe-resurse-cpu.html))
- If a Mac mini does not list the iPhone as a camera, try connecting a USB webcam. One macOS 27 user saw the iPhone appear only then. **Risk:** One user's workaround; the iPhone disappeared again when the webcam was unplugged. ([reported](https://developer.apple.com/forums/thread/850263), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events.
- **Entitlements:** 45, among them private user data (2), kernel and hardware (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.cmio.ContinuityCaptureAgent`, `com.apple.usernotifications.delegate.com.apple.cmio.ContinuityCamera.notifications`.
- **Network:** Probably receives video and audio directly from your nearby iPhone. Its entitlements cover network client and server use, multicast and Wi-Fi access. A user reports that blocking its incoming connections in the firewall broke Continuity Camera.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.networking.multicast`, `com.apple.networkd_privileged`, `com.apple.networkrelay.devices.read`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.CompanionLink`, `com.apple.RemoteDisplay`, `com.apple.RemoteDisplay.Dedicated`, `com.apple.RemoteDisplay.SessionState`, `com.apple.appletv.pbs.bulletin-service-access`, `com.apple.continuitycaptureagent.xpc`, `com.apple.mediacontinuitykit.coex`, `com.apple.mediaremote.device-info`, `com.apple.mediaremote.group-sessions`, `com.apple.mediaremote.remote-control-discovery`, `com.apple.modelmanager.assertion`, `com.apple.nearbyinteraction.background`, `com.apple.private.application-service-browse`, `com.apple.private.avfoundation.capture.toggle-continuity-capture`, `com.apple.private.cmio.extension.configuration`, `com.apple.private.continuitycapture.audioinputprovider`, `com.apple.private.neagent`, `com.apple.private.nearbyinteraction.device-presence`, `com.apple.private.nearbyinteraction.privileged`, `com.apple.private.nehelper.privileged`, `com.apple.private.rtcreportingd`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.sharing.DeviceDiscovery`, `com.apple.systemstatus.publisher.domains`, `com.apple.telephonyutilities.callservicesd`, `com.apple.videoconference.allow-conferencing`, `com.apple.videotoolbox.hardwarevideodecoder`, `com.apple.wifi.manager-access`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## launchd jobs

- `com.apple.cmio.ContinuityCaptureAgent` (agent): `/System/Library/LaunchAgents/com.apple.cmio.ContinuityCaptureAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Continuity Camera disappears when USB webcam is disconnected on Mac mini M4 (macOS 27)](https://developer.apple.com/forums/thread/850263) (Apple Developer Forums, 2026-10): Shows the agent's log lines and the launchctl commands tried. No replies yet.
2. [macos-continuity-camera-fix](https://github.com/quantumaks/macos-continuity-camera-fix) (GitHub): Logs for a Mac with the feature disabled on the host side. Its unofficial tools use private Apple APIs.
3. [Continuity Camera: Use iPhone as a webcam for Mac](https://support.apple.com/102546) (Apple Support): Apple's full requirements and steps, without naming the process.
4. [Add ContinuityCaptureAgent to media blocklist](https://github.com/acidanthera/RestrictEvents/pull/11) (GitHub, 2022-12-06): Developers debate whether the agent wastes CPU on Macs with unsupported GPUs. The change was not merged.
5. [ContinuityCaptureAgent consumes a lot of CPU resources?](https://ihowto.tips/en/macos/continuitycaptureagent-consuma-multe-resurse-cpu.html) (iHowTo.Tips, 2025-02-24): One author's account of a CPU spike, without logs or measurements.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss ContinuityCaptureAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ContinuityCaptureAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContinuityCaptureAgent%3A%20&process=ContinuityCaptureAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContinuityCaptureAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/continuitycaptureagent.md)
