---
name: "AssetCacheManagerService"
summary: "Manages Content Caching, which lets a Mac keep local copies of Apple software and iCloud content for other devices."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AssetCacheServicesExtensions.framework/XPCServices/AssetCacheManagerService.xpc/Contents/MacOS/AssetCacheManagerService"
kind: daemon
launchd_labels: ["com.apple.AssetCacheManagerService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCacheManagerService

Manages Content Caching, which lets a Mac keep local copies of Apple software and iCloud content for other devices.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Content Caching in System Settings \> General \> Sharing, AssetCacheManagerUtil command line tool |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AssetCacheManagerService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheManagerService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheManagerService%3A%20&process=AssetCacheManagerService) |

## What it does

This launchd daemon runs as root, and its man page says it has no configuration options and should not be run manually. It logs to the subsystem com.apple.AssetCacheServices, category Manager, and is separate from the cache itself, AssetCache.

**History.** The man page is dated May 1, 2017. Apple dates the Content Caching restriction to macOS 10.13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCacheManagerService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssetCacheServicesExtensions.framework/XPCServices/AssetCacheManagerService.xpc/Contents/MacOS/AssetCacheManagerService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably turning Content Caching on or off and changing its settings. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Content Caching

## Why it gets busy

- Probably when Content Caching is turned on or off, or its settings change. (inferred)
- Possibly when the cache is moved, imported or flushed. Apple says imports continue in the background, but does not name the process. ([inferred](https://keith.github.io/xcode-man-pages/AssetCacheManagerUtil.8.html))

## What you can do

- Check the cache with AssetCacheManagerUtil status, and eligibility with AssetCacheManagerUtil canActivate. **Risk:** None to the cache; these commands only report. ([documented](https://support.apple.com/en-nz/guide/deployment/content-caching-from-the-command-line-depfaba5bc52/web))
- If activation times out, look for RegistrationError in the status output. In one 2025 case it showed a 500 error from Apple's registration server, and caching worked the next day. **Risk:** Waiting changes nothing on the Mac. One administrator reported this; Apple did not confirm the cause. ([reported](https://www.a6n.co.uk/2025/11/troubleshooting-apple-content-cache.html))
- To empty the cache, run sudo AssetCacheManagerUtil flushCache. **Risk:** Removes all cached content. ([documented](https://support.apple.com/en-nz/guide/deployment/content-caching-from-the-command-line-depfaba5bc52/web))
- If this Mac does not need to serve other devices, turn off Content Caching in Sharing settings. **Risk:** Other devices lose access to this Mac's cache. ([documented](https://support.apple.com/en-by/guide/mac-help/mchl3b6c3720/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AssetCacheManagerService`.
- **Network:** Content Caching downloads a signed configuration from Apple over HTTP on port 80. It registers the Mac's private IP address and listening port with Apple, refreshing hourly or when the network changes. Apple does not say which process connects.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.security.protected-system-container`

</details>

## Files

- `/Library/Application Support/Apple/AssetCache/Data`: Cached content. An administrator can move it with AssetCacheManagerUtil moveCacheTo. ([source](https://support.apple.com/en-nz/guide/deployment/content-caching-from-the-command-line-depfaba5bc52/web))
- `/Library/Application Support/Apple/AssetCache/Metrics`: Content Caching metrics, which stay here even if the cache is moved. ([source](https://support.apple.com/en-hk/guide/deployment/dep0504346e1/web))
- `/Library/Preferences/com.apple.AssetCache.plist`: Content Caching settings. ([source](https://www.a6n.co.uk/2025/11/troubleshooting-apple-content-cache.html))

## Management profile keys

- `allowContentCaching (com.apple.applicationaccess)`: False disables content caching. The declarative equivalent is DenyActivation, with the opposite value. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `AutoActivation (com.apple.AssetCache.managed)`: True turns on the content cache when possible and prevents turning it off. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml))
- `CacheLimit (com.apple.AssetCache.managed)`: Sets the cache's maximum disk space in bytes; 0 means unlimited. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml))

## launchd jobs

- `com.apple.AssetCacheManagerService` (daemon): `/System/Library/LaunchDaemons/com.apple.AssetCacheManagerService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Troubleshooting Apple Content Cache Registration Failures: A Deep Dive](https://www.a6n.co.uk/2025/11/troubleshooting-apple-content-cache.html) (a6n.co.uk, 2025-11-05): Follows a failed activation on macOS 26.0 with status output and a packet capture, and deletes the settings file.
2. [Inside the Content Caching server: performance and troubleshooting](https://eclecticlight.co/2021/06/15/inside-the-content-caching-server-performance-and-troubleshooting/) (The Eclectic Light Company, 2021-06-15): Explains the cache's log entries, including its five-minute summary.
3. [Content Caching server in macOS](https://georgegarside.com/blog/macos/high-sierra-content-caching/) (George Garside, 2017-09-23): Covers the "temporarily unavailable" error and testing the connection to Apple's registration server.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss AssetCacheManagerService

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCacheManagerService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheManagerService%3A%20&process=AssetCacheManagerService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheManagerService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcachemanagerservice.md)
