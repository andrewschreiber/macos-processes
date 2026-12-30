---
name: "arkitd"
summary: "Probably the Mac's ARKit background service, which appears to supply tracking data to apps showing immersive content on Apple Vision Pro."
summary_basis: inferred
path: "/usr/libexec/arkitd"
kind: agent
launchd_labels: ["com.apple.arkitd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# arkitd

Probably the Mac's ARKit background service, which appears to supply tracking data to apps showing immersive content on Apple Vision Pro.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Mac apps that show immersive content on Apple Vision Pro, ARKit on macOS |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about arkitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22arkitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=arkitd%3A%20&process=arkitd) |

## What it does

arkitd runs as a per-user launchd agent and links the private-looking ARKitDaemon framework. Its Mach services are named for control, device connection, gaze tracking, hand tracking and streaming prediction. Its entitlements cover outgoing network connections, Rapport, CompanionLink and peer-to-peer Wi-Fi, which suggests it talks to a nearby device. Apple's installed man page is an unfilled template and does not explain it.

**History.** Apple said at WWDC 2025 that ARKit and its world tracking provider are now available on macOS, and the matching RemoteImmersiveSpace API requires macOS 26. No source found says when arkitd first shipped on the Mac.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.arkitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/arkitd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably ARKit tracking in Mac apps that render immersive scenes on Vision Pro. (inferred)

## Why it gets busy

- Probably when a Mac app with an open remote immersive space on Apple Vision Pro requests tracking data. (inferred)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.arkit.service.control`, `com.apple.arkit.service.deviceConnection`, `com.apple.arkit.service.gazeTracking`, `com.apple.arkit.service.handTracking`, `com.apple.arkit.service.streamingPrediction`.
- **Network:** Its entitlements allow outgoing connections, multicast, Rapport, CompanionLink and peer-to-peer Wi-Fi, probably to reach a nearby Apple Vision Pro. No source found describes its actual traffic.

<details><summary>All entitlements</summary>

**Network and iCloud:** `Outgoing Network Connections`, `com.apple.developer.networking.multicast`

**Other:** `com.apple.CompanionLink`, `com.apple.private.application-service-browse`, `com.apple.private.corewifi`, `com.apple.private.neagent`, `com.apple.rapport.Client`, `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.arkitd` (agent): `/System/Library/LaunchAgents/com.apple.arkitd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Immersive space sometimes opens with a broken world origin (world anchors fail with error 200, recenter times out)](https://developer.apple.com/forums/thread/853835) (Apple Developer Forums, 2026-10): Shows an arkitd error in visionOS 27 logs, with an Apple engineer's reply; covers Vision Pro, not the Mac.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss arkitd

Seen it use too much CPU, or know what is missing here? [Open an issue about arkitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=arkitd%3A%20&process=arkitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22arkitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/arkitd.md)
