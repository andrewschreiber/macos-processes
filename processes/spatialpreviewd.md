---
name: "spatialpreviewd"
summary: "Probably the background service behind Spatial Preview, which shows Mac documents and 3D models on a nearby Apple Vision Pro in macOS 27."
summary_basis: inferred
path: "/usr/libexec/spatialpreviewd"
kind: agent
launchd_labels: ["com.apple.remotespatialpreviewd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spatialpreviewd

Probably the background service behind Spatial Preview, which shows Mac documents and 3D models on a nearby Apple Vision Pro in macOS 27.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Spatial Preview, Apple Vision Pro button in Preview, Mac apps that use the Spatial Preview framework, Mac Virtual Display, SharePlay |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about spatialpreviewd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spatialpreviewd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spatialpreviewd%3A%20&process=spatialpreviewd) |

## What it does

No Apple page found names this process. It links the SpatialPreviewServices framework and frameworks for networking, Sidecar and SharePlay group activities, which fits a helper that finds a headset and carries preview sessions.

**History.** Apple introduced the Spatial Preview framework at WWDC26 for macOS 27 or later. No source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotespatialpreviewd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spatialpreviewd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably viewing Mac documents and 3D models on Apple Vision Pro from Preview and other apps that use the framework. (inferred)

## Why it gets busy

- Probably when a Mac app sends a large 3D scene to Apple Vision Pro. Apple suggests a loading bar for large syncs, but does not name this process. ([inferred](https://developer.apple.com/videos/play/wwdc2026/282/))

## What you can do

- If Spatial Preview keeps loading or does nothing, disconnect any VPN on the Mac and try again, which one developer reported solved it. **Risk:** Traffic loses VPN protection, and a work VPN may be required by policy. ([reported](https://developer.apple.com/forums/thread/831263?answerId=893898022))
- Put the Mac and Apple Vision Pro on the same Wi-Fi network, or connect them by USB, as Apple requires. **Risk:** Interrupts other connections on the Mac. ([documented](https://support.apple.com/en-gb/guide/apple-vision-pro/tan5c19af203))
- Save the document in Preview before you share it. Unsaved documents cannot sync. **Risk:** May overwrite the earlier version. ([documented](https://support.apple.com/en-gb/guide/apple-vision-pro/tan5c19af203))

## What it can reach

- **Entitlements:** 15, among them kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.remotespatialpreviewd`, `com.apple.remotespatialpreviewd.cli`.
- **Network:** Probably sends preview content to a nearby Apple Vision Pro. Its entitlements allow it to act as network client and server, but the ports are not known.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.developer.team-identifier`, `com.apple.private.application-service-browse`, `com.apple.private.arkit.authorization`, `com.apple.private.copresence`, `com.apple.private.copresence.system-activities`, `com.apple.private.sandbox.profile:embedded`, `com.apple.rapport.Client`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.daemon-container`

</details>

## launchd jobs

- `com.apple.remotespatialpreviewd` (agent): `/System/Library/LaunchAgents/com.apple.remotespatialpreviewd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Discover the Spatial Preview framework](https://developer.apple.com/videos/play/wwdc2026/282/) (Apple Developer, 2026): Apple on device selection, live sessions, scene optimization and SharePlay.
2. [SpatialPreviewSample project from Spatial Preview framework is unable to stream to Vision Pro](https://developer.apple.com/forums/thread/831263?answerId=893898022) (Apple Developer Forums, 2026-06): A failed Spatial Preview connection, Apple engineers' replies, and the VPN that caused it.
3. [Mac spatial preview feature: Supported with Blender?](https://developer.apple.com/forums/thread/833230) (Apple Developer Forums, 2026-06): 3D app support, and a report of heavy scenes arriving as a placeholder cube.
4. [View content from your Mac on Apple Vision Pro](https://support.apple.com/en-in/guide/preview/878c98c007b1/mac) (Apple Support): Steps for starting, changing and ending a session in Preview.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss spatialpreviewd

Seen it use too much CPU, or know what is missing here? [Open an issue about spatialpreviewd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spatialpreviewd%3A%20&process=spatialpreviewd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spatialpreviewd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spatialpreviewd.md)
