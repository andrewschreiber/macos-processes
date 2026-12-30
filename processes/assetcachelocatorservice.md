---
name: "AssetCacheLocatorService"
summary: "Finds Macs on the local network that run Content Caching, so this Mac can get Apple software and iCloud content locally."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AssetCacheServices.framework/Versions/A/XPCServices/AssetCacheLocatorService.xpc/Contents/MacOS/AssetCacheLocatorService"
kind: daemon
launchd_labels: ["com.apple.AssetCacheLocatorService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCacheLocatorService

Finds Macs on the local network that run Content Caching, so this Mac can get Apple software and iCloud content locally.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_assetcache |
| Starts | On demand |
| Connected with | Content Caching, App Store downloads and updates, macOS software updates, iCloud content downloads |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AssetCacheLocatorService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheLocatorService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheLocatorService%3A%20&process=AssetCacheLocatorService) |

## What it does

This is the client side of Content Caching: it looks for caches and does not store the shared content itself. Apple says a client sends its private IP address to an Apple locator service, which returns a ranked list of matching caches. The client then tests each cache with an HTTP request and marks those that fail as unavailable. launchd has two jobs for it, one for the logged-in user and one that runs as \_assetcache.

**History.** Users discussed it on OS X Yosemite 10.10.1. The macOS 10.12.6 man page says it finds "Apple caching servers"; the current page says "macOS Content Caches".

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCacheLocatorService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssetCacheServices.framework/Versions/A/XPCServices/AssetCacheLocatorService.xpc/Contents/MacOS/AssetCacheLocatorService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.3 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Mac probably cannot discover local caches, so supported downloads would come from Apple over the internet. (inferred)
- App Store updates may stall. One Yosemite-era Apple Community user blocked its network access, and updates began only after access was restored. ([reported](https://web.archive.org/web/20261116233721/https://discussions.apple.com/thread/6727455), not rechecked)

## Why it gets busy

- Startup or a network change starts a new search for caches. ([documented](https://support.apple.com/en-ca/guide/deployment/depde72e125f))
- The search repeats every hour. ([documented](https://support.apple.com/en-ca/guide/deployment/depde72e125f))

**Normal or not?** Apple describes a short network request about once an hour, at startup or after a network change. Finding no cache is expected on a network without one, and Apple says that result is held for 24 hours or until the device restarts.

## What you can do

- If a known cache is not found, run AssetCacheLocatorUtil in Terminal on the client to refresh the list and show which caches are found and reachable, for system daemons and the current user. **Risk:** Low. Resets every found cache to healthy, losing earlier failure marks. ([documented](https://keith.github.io/xcode-man-pages/AssetCacheLocatorUtil.8.html))
- With several public IP addresses, check the \_aaplcache.\_tcp DNS TXT record with dig, then confirm with AssetCacheLocatorUtil that the client has picked it up. **Risk:** Checking is harmless. Editing affects every client using that DNS domain. ([documented](https://support.apple.com/en-la/guide/deployment/depe6ded0780/web))
- If the proxy PAC file is delivered over HTTPS and no caches are found, test with an HTTP PAC file or manual proxy settings. One administrator reported that this fixed discovery on iPadOS 17. **Risk:** A PAC file sent over HTTP can be read or changed in transit. The report covers iOS and iPadOS, not macOS. ([reported](https://developer.apple.com/forums/thread/738764))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.AssetCacheLocatorService`.
- **Network:** Connects to Apple's locator service at lcdn-locator.apple.com on TCP 443. Apple also lists serverstatus.apple.com on TCP 443, which clients use to determine their public IP address. Clients also test local caches over HTTP and may query DNS for more public IP addresses.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.AssetCache.import`

</details>

## launchd jobs

- `com.apple.AssetCacheLocatorService` (daemon): `/System/Library/LaunchDaemons/com.apple.AssetCacheLocatorService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AssetCacheLocatorService does not support HTTPS URL schemes for PAC](https://developer.apple.com/forums/thread/738764) (Apple Developer Forums, 2023-10): Detailed logs of failed discovery behind a proxy on iPadOS 17, with a workaround. No reply from Apple.
2. [What are "nsurlsessiond" and "AssetCacheLocatorService"?](https://web.archive.org/web/20261116233721/https://discussions.apple.com/thread/6727455) (Apple Community, archived copy): Users ask about its hourly connections. One tests how blocking it affects App Store updates.
3. [Intro to content caching](https://support.apple.com/en-ca/guide/deployment/depde72e125f) (Apple Platform Deployment, 2026-09-17): Apple's full description of how clients find, rank and test caches, and how to restrict it.
4. [AssetCacheLocatorUtil(8)](https://keith.github.io/xcode-man-pages/AssetCacheLocatorUtil.8.html) (keith.github.io): Man page for the diagnostic tool that shows found caches and their health.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss AssetCacheLocatorService

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCacheLocatorService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheLocatorService%3A%20&process=AssetCacheLocatorService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheLocatorService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcachelocatorservice.md)
