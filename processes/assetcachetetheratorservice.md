---
name: "AssetCacheTetheratorService"
summary: "Supports sharing the Mac's internet connection with devices connected by USB. It is part of Content Caching."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AssetCacheServicesExtensions.framework/XPCServices/AssetCacheTetheratorService.xpc/Contents/MacOS/AssetCacheTetheratorService"
kind: daemon
launchd_labels: ["com.apple.AssetCacheTetheratorService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCacheTetheratorService

Supports sharing the Mac's internet connection with devices connected by USB. It is part of Content Caching.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Content Caching, Internet Connection checkbox in the Content Caching options, Tethered caching for iPhone and iPad over USB |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AssetCacheTetheratorService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheTetheratorService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheTetheratorService%3A%20&process=AssetCacheTetheratorService) |

## What it does

This launchd daemon runs as root, has no configuration options, and Apple says users should not run it manually. Apple calls the feature tethered caching: iPhone and iPad devices connected by cable also use the Mac's cached content, and AssetCacheTetheratorUtil turns it on or off.

**History.** The man page is dated May 1, 2017. Tethered caching arrived in macOS 10.12.4 as a command and joined Content Caching in System Preferences in macOS High Sierra.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCacheTetheratorService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssetCacheServicesExtensions.framework/XPCServices/AssetCacheTetheratorService.xpc/Contents/MacOS/AssetCacheTetheratorService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, iPhone and iPad devices connected by USB lose the Mac's internet connection, leaving those with Wi-Fi and cellular off offline. ([inferred](https://support.apple.com/guide/mac-help/mchl3b6c3720))

**Supported way to turn it off.** System Settings \> General \> Sharing \> Content Caching \> Info button \> Internet Connection checkbox. Content Caching itself must also be on.

## What you can do

- Run AssetCacheTetheratorUtil status in Terminal to see the state of tethering; root is not needed. **Risk:** None expected. ([documented](https://keith.github.io/xcode-man-pages/AssetCacheTetheratorUtil.8.html))
- Read its messages in Console or with the log command. Filter for subsystem com.apple.AssetCacheServices and category Tetherator. **Risk:** None expected. ([documented](https://manp.gs/mac/8/AssetCacheTetheratorService))
- If a USB device gets no connection, turn off its Personal Hotspot, tap Trust when asked, then check that Internet Connection is selected in the Content Caching options. **Risk:** Other devices using that hotspot lose their connection. ([documented](https://support.apple.com/guide/mac-help/mchl3b6c3720))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.AssetCacheTetheratorService`.
- **Network:** Internet requests from USB-connected devices go through the Mac. No source found lists servers that this process contacts itself.

## Management profile keys

- `DenyTetheredCaching (com.apple.AssetCache.managed)`: Set to false in Apple's example Content Caching profile. Apple lists this payload for macOS 10.13.4 to 27.0. ([source](https://developer.apple.com/documentation/devicemanagement/contentcachingservice.md))
- `Deny tethered caching (com.apple.configuration.content-cache.settings)`: Turns tethered caching off and overrides Auto enable tethered caching. Declarative configuration for macOS 27. ([source](https://support.apple.com/guide/deployment/depa23d42e67/web))
- `Auto enable tethered caching (com.apple.configuration.content-cache.settings)`: Turns on internet connection sharing when possible and prevents turning it off. Content caching must also be on. ([source](https://support.apple.com/guide/deployment/depa23d42e67/web))

## launchd jobs

- `com.apple.AssetCacheTetheratorService` (daemon): `/System/Library/LaunchDaemons/com.apple.AssetCacheTetheratorService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Set up content caching on Mac](https://support.apple.com/guide/mac-help/mchl3b6c3720) (support.apple.com): Apple's steps for sharing over USB, including those on the iPhone or iPad.
2. [MacOS 27 Allow Tethered Caching with Blueprints](https://community.jamf.com/general-discussions-2/macos-27-allow-tethered-caching-with-blueprints-59000) (community.jamf.com, 2026-10-05): An admin finds AllowTetheredCaching still 0 on macOS 27 after enabling the automatic setting. No replies when checked.
3. [AssetCacheTetheratorUtil(8)](https://keith.github.io/xcode-man-pages/AssetCacheTetheratorUtil.8.html) (keith.github.io): Man page of the companion command: enable, disable, isEnabled, status and JSON output.
4. [Tethered caching on macOS Sierra (archived Apple article)](https://support.apple.com/kb/HT207523) (support.apple.com): Background on the original Sierra version and its requirements.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss AssetCacheTetheratorService

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCacheTetheratorService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheTetheratorService%3A%20&process=AssetCacheTetheratorService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheTetheratorService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcachetetheratorservice.md)
