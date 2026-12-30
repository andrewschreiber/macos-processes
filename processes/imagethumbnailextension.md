---
name: "ImageThumbnailExtension"
summary: "Makes the thumbnails of image files, including camera RAW photos, that Finder shows in place of generic icons."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/ImageThumbnailExtension.appex/Contents/MacOS/ImageThumbnailExtension"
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

# ImageThumbnailExtension

Makes the thumbnails of image files, including camera RAW photos, that Finder shows in place of generic icons.

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Finder icon previews, Quick Look thumbnails, Camera RAW photos in Finder |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about ImageThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ImageThumbnailExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ImageThumbnailExtension%3A%20&process=ImageThumbnailExtension) |

## What it does

This app extension ships with macOS as part of Quick Look, links ImageIO and CoreSVG, and has a private entitlement for RAW images; a published log shows QuickLookThumbnailingDaemon queuing its request for a JPEG file after the cache lookup failed. It has no launchd job, so it probably starts only when a thumbnail is requested.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.quicklook.thumbnail.ImageExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/ImageThumbnailExtension.appex/Contents/MacOS/ImageThumbnailExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New image files would probably show generic icons in Finder. (inferred)

**Supported way to turn it off.** Finder \> View \> Show View Options \> uncheck Show icon preview. Use as Defaults applies it more widely, but folders with their own view settings may keep previews. This affects Finder icons only.

## Why it gets busy

- Canon CR3 RAW photos shot with HDR PQ. Users on macOS 15 report several busy performance cores and possibly no thumbnail. ([reported](https://web.archive.org/web/20261116085310/https://discussions.apple.com/thread/255833122), not rechecked)
- Opening a folder with at least one DNG file. A user on macOS 15.0 to 15.3.2 saw very high CPU use and up to 12 GB of memory. ([reported](https://web.archive.org/web/20261120165545/https://discussions.apple.com/thread/256017291), not rechecked)
- Opening a folder with many images that lack cached thumbnails. (inferred)

## What you can do

- On an early macOS 15 release, update to 15.5 or later. The user with the DNG problem says this stopped the CPU and memory spike. **Risk:** May be partial: the same user still saw some black DNG thumbnails, and another reported that CR3 HDR PQ files still failed on 15.5. ([reported](https://web.archive.org/web/20261120165545/https://discussions.apple.com/thread/256017291), not rechecked)
- For Canon CR3 files, turn off HDR PQ in the camera before you shoot. A user reports that thumbnails then worked in macOS 15.1. **Risk:** New photos lose HDR PQ; existing photos do not change. ([reported](https://web.archive.org/web/20261116085310/https://discussions.apple.com/thread/255833122), not rechecked)
- Open the triggering folder in Finder, choose View \> Show View Options, and uncheck Show icon preview. **Risk:** Images in that folder show generic icons. ([reported](https://web.archive.org/web/20261116085310/https://discussions.apple.com/thread/255833122), not rechecked)
- Reset the Quick Look caches by running qlmanage -r in Terminal. **Risk:** Thumbnails might be slow for a while. ([reported](https://eclecticlight.co/2026/05/20/tackle-quicklook-problems/))

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.extension-sandbox-profile`, `com.apple.private.quicklook-thumbnail.raw-image`, `com.apple.private.security.message-filter`, `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Tackle QuickLook problems](https://eclecticlight.co/2026/05/20/tackle-quicklook-problems/) (The Eclectic Light Company, 2026-05-20): Shows how to trace a thumbnail request in the log and find where it fails.
2. [QuickLook Thumbnail generation problems with Canon CR3 RAW images (Sequoia)](https://web.archive.org/web/20261116085310/https://discussions.apple.com/thread/255833122) (Apple Community, archived copy): Users trace the CPU load to CR3 HDR PQ files and compare workarounds.
3. [Finder stops rendering thumbnails after opening folder with DNG files](https://web.archive.org/web/20261120165545/https://discussions.apple.com/thread/256017291) (Apple Community, archived copy): Describes the DNG trigger across several macOS 15 versions and what changed in 15.5.
4. [Missing QuickLook thumbnail for supported (Canon R Series) camera RAW file type (Sequoia)](https://web.archive.org/web/20261116092437/https://discussions.apple.com/thread/255830113) (Apple Community, archived copy): Discusses missing CR3 thumbnails and a suspected link to embedded HEVC previews.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss ImageThumbnailExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ImageThumbnailExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ImageThumbnailExtension%3A%20&process=ImageThumbnailExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ImageThumbnailExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imagethumbnailextension.md)
