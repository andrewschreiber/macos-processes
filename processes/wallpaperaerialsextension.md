---
name: "WallpaperAerialsExtension"
summary: "Draws Apple's aerial video wallpapers: the moving landscape, cityscape, underwater and Earth scenes in Wallpaper settings."
summary_basis: reported
path: "/System/Library/ExtensionKit/Extensions/WallpaperAerialsExtension.appex/Contents/MacOS/WallpaperAerialsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WallpaperAerialsExtension

Draws Apple's aerial video wallpapers: the moving landscape, cityscape, underwater and Earth scenes in Wallpaper settings.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Aerial wallpapers, Aerial screen savers, System Settings \> Wallpaper |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WallpaperAerialsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WallpaperAerialsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WallpaperAerialsExtension%3A%20&process=WallpaperAerialsExtension) |

## What it does

It is a sandboxed system extension, not a launchd job, and a developer who watched its open files found that it plays the selected aerial. Its entitlements also allow location access and work with the system's cache cleanup, and Apple has no man page for it.

**History.** A September 2025 article about macOS 26 Tahoe names it as the aerial wallpaper renderer. No source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wallpaper.extension.aerials"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/WallpaperAerialsExtension.appex/Contents/MacOS/WallpaperAerialsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 37 MB |
| CPU time, idle desktop | 0.12 s in 30 minutes, 1.26 s in the first hour after startup |
| Wakeups, idle desktop | 873 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Aerial wallpapers would probably freeze or not appear. (inferred)
- The matching aerial screen saver would probably not play. (inferred)

**Supported way to turn it off.** System Settings \> Wallpaper: choose a picture or color that is not an aerial. Check the screen saver too, as it uses the same aerial by default.

## Why it gets busy

- An aerial starts to move, which Apple says happens as you lock or unlock the Mac. ([documented](https://support.apple.com/guide/mac-help/mchlp3013/mac))
- Memory can grow in VTDecoderXPCService, a separate process that decodes its video. One user measured a 44 GB footprint there in November 2026. ([reported](https://github.com/kiskodzsek/marveen/pull/116))

## What you can do

- If VTDecoderXPCService keeps growing while an aerial is set, choose a still picture in System Settings \> Wallpaper and a screen saver that is not an aerial. **Risk:** You lose the moving wallpaper and matching screen saver. Not proven alone: the one report behind this step also stopped the extension by hand. ([inferred](https://github.com/kiskodzsek/marveen/pull/116))

## What it can reach

- **Entitlements:** 11, among them private user data (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, probably to download aerial videos or their catalog, but no source found names the servers or confirms that it does the download.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.location`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.locationd.effective_bundle`, `com.apple.private.CacheDelete`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Application Support/com.apple.wallpaper/aerials/videos/`: Aerial videos, as reported on macOS 26. Not confirmed for macOS 27. ([source](https://blog.hloth.dev/tahoe-dynamic-video-wallpapers))
- `/Library/Application Support/com.apple.idleassetsd/Customer/`: Reported aerial video location on macOS 15 and earlier. Old files can remain after an upgrade. ([source](https://macplus.pro/wallpapervideoextension-high-cpu-macos-tahoe.html))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix(mem-relief): stop the macOS video-decoder leak, name large processes, swap bands in GB](https://github.com/kiskodzsek/marveen/pull/116) (github.com, 2026-11-04): Timed memory and swap measurements tying a growing video decoder to this extension.
2. [Tahoe dynamic video wallpapers](https://blog.hloth.dev/tahoe-dynamic-video-wallpapers) (blog.hloth.dev, 2025-09-17): How the author identified the process and its video files.
3. [WallpaperVideoExtension High CPU on macOS 26 Tahoe](https://macplus.pro/wallpapervideoextension-high-cpu-macos-tahoe.html) (macplus.pro, 2026-12-11): Compares it with WallpaperVideoExtension and covers leftover video folders. The site sells a wallpaper app.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss WallpaperAerialsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about WallpaperAerialsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WallpaperAerialsExtension%3A%20&process=WallpaperAerialsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WallpaperAerialsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wallpaperaerialsextension.md)
