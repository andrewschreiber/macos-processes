---
name: "WallpaperAgent"
summary: "Manages the logged-in user's desktop wallpaper and screen saver choices, using separate extensions for images and video."
summary_basis: reported
path: "/System/Library/CoreServices/WallpaperAgent.app/Contents/MacOS/WallpaperAgent"
kind: agent
launchd_labels: ["com.apple.wallpaper.agent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WallpaperAgent

Manages the logged-in user's desktop wallpaper and screen saver choices, using separate extensions for images and video.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | System Settings \> Wallpaper, Desktop picture on each Space and display, Aerial and Dynamic Wallpapers, Screen saver selection |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WallpaperAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WallpaperAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WallpaperAgent%3A%20&process=WallpaperAgent) |

## What it does

launchd runs it as a per-user agent and restarts it after it quits. Users report that it holds the settings from Index.plist in memory, so manual edits have no effect until it restarts.

**History.** Users identified it as the manager of the wallpaper settings file in macOS Sonoma in October 2023. A bug report says the image cache growth was reportedly fixed in macOS 15.1, then reported again in macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wallpaper.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/WallpaperAgent.app/Contents/MacOS/WallpaperAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.31 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The desktop picture briefly flashes to black on restart, according to one source. ([reported](https://forum.iscreensaver.com/t/understanding-the-macos-sonoma-screensaver-plist/718/2))
- Wallpaper settings changes would probably not take effect. (inferred)

## Why it gets busy

- An app or script often sets a new image file as wallpaper, and the agent keeps a BMP file for each. One report on macOS 27 counted about 24 GB in 5 days. ([reported](https://github.com/zamanworks/iconscape/issues/1))
- A third-party wallpaper app rotates a playlist and also sets each picture as the desktop picture. A user on macOS 27.2.1 saw the cache grow without limit. ([reported](https://github.com/MMFoundation/WallpaperMachine/issues/421))

## What you can do

- If the cache keeps growing, find the app that changes the wallpaper often and turn off its option to set the macOS desktop picture. In WallpaperMachine this is "Use the wallpaper as the macOS desktop picture". **Risk:** The app no longer updates the macOS desktop picture. Existing cache files stay on disk. ([reported](https://github.com/MMFoundation/WallpaperMachine/issues/421))
- To recover space, one user quit the wallpaper app, deleted the BMP files in the agent's image cache, then ran: killall WallpaperAgent. Only the current wallpaper's files came back. **Risk:** The same report says Apple's developer support considers changing these files unsupported. Deleted files cannot be recovered, and the cache grows again if the app keeps changing pictures. ([reported](https://github.com/zamanworks/iconscape/issues/1))
- If a change to the wallpaper settings file is ignored, run: killall WallpaperAgent right after the edit. **Risk:** Brief flash to black. ([reported](https://forum.iscreensaver.com/t/understanding-the-macos-sonoma-screensaver-plist/718/2))

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos, all files (Full Disk Access).
- **Entitlements:** 21, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.wallpaper.notifications.sonoma-first-run`, `com.apple.wallpaper`, `com.apple.wallpaper.CacheDelete`, `com.apple.wallpaper.debug.service`, `com.apple.wallpaper.public`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.chrono.controls`, `com.apple.developer.extension-host.screensaver`, `com.apple.extensionkit.host.extension-point-identifiers`, `com.apple.idleassetsd.screen-saver-service`, `com.apple.private.CacheDelete`, `com.apple.private.coreservices.definesExtensionPoint`, `com.apple.private.dock.spaces`, `com.apple.private.skylight.desktop-effects`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.wallpaper.export`, `com.apple.private.wallpaper.extension-host`, `com.apple.runningboard.underlyingassertion`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-register.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Files

- `~/Library/Application Support/com.apple.wallpaper/Store/Index.plist`: Screen saver choices on macOS Sonoma. Users report that the system can overwrite manual edits with values in memory. ([source](https://github.com/JohnCoates/Aerial/issues/1332))
- `~/Library/Containers/com.apple.wallpaper.agent/Data/Library/Caches/com.apple.wallpaper.caches/`: Wallpaper images cached as BMP files. ([source](https://github.com/zamanworks/iconscape/issues/1))
- `~/Library/Application Support/com.apple.wallpaper/aerials/`: Aerial videos downloaded on macOS 27, according to a third-party tool's author. Earlier versions used a system folder. ([source](https://github.com/TylerJamesNz/aerial-rotate))
- `~/Library/Containers/com.apple.wallpaper.extension.image/`: Image extension's container. On macOS 26 it holds wallpaper configuration as embedded plist data. ([source](https://bartreardon.github.io/2025/12/04/adding-wallpaper-folders-to-macos-system-settings.html))

## Management profile keys

- `com.apple.desktop: override-picture-path`: Sets the desktop picture path. If set, the picture is always locked. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.desktop.yaml))
- `com.apple.applicationaccess: allowWallpaperModification`: If false, prevents changing the wallpaper. Available from macOS 10.13, not with User Enrollment. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.wallpaper.agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.wallpaper.plist`

## Security history

- [CVE-2026-132358](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to access sensitive user data. Apple names the component Wallpaper, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[macOS 27\] com.apple.wallpaper.caches still grows unboundedly during 1-minute playlist rotation](https://github.com/MMFoundation/WallpaperMachine/issues/421) (GitHub, 2026-12-22): Why playlist rotation creates new bitmaps, with a 7-day test after turning the option off.
2. [Wallpaper updates fill the disk via macOS WallpaperAgent cache (~24 GB in 5 days)](https://github.com/zamanworks/iconscape/issues/1) (GitHub, 2026-12-09): File counts, sizes, daily growth, Apple feedback numbers and a before-and-after cache clearing test.
3. [com.apple.wallpaper.caches taking up 100GB in space](https://github.com/MMFoundation/WallpaperMachine/discussions/75) (GitHub, 2026-10-23): How picture count and display size add up to 104 GB, and which app version reduced the growth.
4. [MacOS Sonoma Screen Saver Configuration plist](https://github.com/JohnCoates/Aerial/issues/1332) (GitHub, 2023-10-02): Developers work out the Index.plist format and why edits need an agent restart.
5. [Adding wallpaper folders to macOS System Settings](https://bartreardon.github.io/2025/12/04/adding-wallpaper-folders-to-macos-system-settings.html) (bartreardon.github.io, 2025-12-04): For admins: how macOS 26 stores added wallpaper folders, and a tool to add them.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss WallpaperAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about WallpaperAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WallpaperAgent%3A%20&process=WallpaperAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WallpaperAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wallpaperagent.md)
