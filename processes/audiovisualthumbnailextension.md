---
name: "AudiovisualThumbnailExtension"
summary: "Built-in Quick Look extension that probably makes the video and audio thumbnails shown in Finder and other apps."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/AudiovisualThumbnailExtension.appex/Contents/MacOS/AudiovisualThumbnailExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AudiovisualThumbnailExtension

Built-in Quick Look extension that probably makes the video and audio thumbnails shown in Finder and other apps.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/audiovisualthumbnailextension)

## Why it gets busy

- Probably a folder with many video or audio files that have no thumbnails yet is shown. (inferred)

**Normal or not?** The QuickLook Video developer says a volume cannot be unmounted while Quick Look is making thumbnails of its files. If it is still blocked after a couple of minutes, this process may be holding a file open.

## What you can do

- If a volume will not unmount, wait a couple of minutes for Quick Look and Spotlight to finish. **Risk:** No risk to data; the volume stays mounted. ([github.com](https://github.com/Marginal/QuickLookVideo/wiki/Troubleshooting), reported)
- If it is still blocked, quit AudiovisualThumbnailExtension, then eject again. **Risk:** Thumbnails in progress may be lost and stay generic until requested again. ([github.com](https://github.com/Marginal/QuickLookVideo/wiki/Troubleshooting), reported)
- As a last step, force unmount the volume. **Risk:** Apps still writing to the volume can lose data. Close open files and stop copies first. ([github.com](https://github.com/Marginal/QuickLookVideo/wiki/Troubleshooting), reported)

## Is AudiovisualThumbnailExtension a virus?

The genuine AudiovisualThumbnailExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.AudiovisualExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/AudiovisualThumbnailExtension.appex/Contents/MacOS/AudiovisualThumbnailExtension`.

## Can I disable AudiovisualThumbnailExtension?

- Video and audio files would probably show generic icons. (inferred)

## What does AudiovisualThumbnailExtension do?

It is an app extension in the system ExtensionKit folder, not a launchd job, with a private Quick Look entitlement for video and links to AVFoundation and VideoToolbox. No Apple page describing it by name was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Quick Look, Finder icon previews, Video and audio files.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.developer.hardened-process`
- `com.apple.private.extension-sandbox-profile`
- `com.apple.private.quicklook-thumbnail.video`
- `com.apple.private.security.message-filter`
- `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Explainer: QuickLook](https://eclecticlight.co/2026/05/16/explainer-quicklook/) (eclecticlight.co, 2026-05-16): Explains how Finder requests and caches thumbnails and why some files get generic icons. Does not name this process.
2. [Troubleshooting, QuickLook Video wiki](https://github.com/Marginal/QuickLookVideo/wiki/Troubleshooting) (github.com, 2026-11-20): A video thumbnail add-on's developer explains blocked volumes, missing thumbnails and Spotlight load.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AudiovisualThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudiovisualThumbnailExtension%3A%20&process=AudiovisualThumbnailExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudiovisualThumbnailExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
