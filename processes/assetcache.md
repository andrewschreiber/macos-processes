---
name: "AssetCache"
summary: "Runs Content Caching, which keeps local copies of Apple-distributed software and content for faster downloads by other devices on the network."
summary_basis: documented
path: "/usr/libexec/AssetCache/AssetCache"
kind: daemon
launchd_labels: ["com.apple.AssetCache.builtin"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCache

Runs Content Caching, which keeps local copies of Apple-distributed software and content for faster downloads by other devices on the network.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Content Caching in Sharing settings, Software updates for devices on the local network, App Store downloads, iCloud photos and documents, Caches tab in Activity Monitor |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AssetCache](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCache%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCache%3A%20&process=AssetCache) |

## What it does

The launchd job com.apple.AssetCache.builtin runs it as root and keeps it alive, so its presence probably does not prove that Content Caching is on; check the Sharing settings. It can store Apple software updates, apps, and iCloud data such as photos and documents, and work with peer and parent caches.

**History.** Content caching began in OS X Server in 2012 and moved to every Mac's Sharing settings in macOS 10.13 High Sierra (2017). macOS 27 added a declarative configuration.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCache"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AssetCache/AssetCache`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac stops serving cached Apple updates, apps and iCloud content. The service also works only while the Mac is awake. ([documented](https://support.apple.com/guide/mac-help/mchleaf1e61d))
- Clients probably download from another cache or directly from Apple. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Content Caching

## Why it gets busy

- Many clients request content at once. Apple says to check this process in Activity Monitor and add caches if the processor stays heavily loaded. ([documented](https://support.apple.com/guide/deployment/dep0504346e1))
- The cache can grow large: CacheLimit defaults to 0 (unlimited), and only 2 GB of free space is kept. ([documented](https://support.apple.com/bn-in/guide/deployment/depc8f669b20/web))
- It adds a row to its metrics database every minute while the cache runs. ([documented](https://support.apple.com/guide/deployment/dep0504346e1))

**Normal or not?** Load that rises while clients download is expected; Apple treats constant heavy processor use as a sign that more caches are needed. In Activity Monitor's Caches tab, lower cache pressure is better, and 100 percent means the cache has rejected requests for lack of space.

## What you can do

- If this Mac does not need to serve other devices, turn off Content Caching in System Settings \> General \> Sharing. **Risk:** Devices that used this cache may download more from the internet. ([documented](https://support.apple.com/guide/mac-help/mchl3b6c3720))
- If the cache takes too much disk space, set a cache size in the Content Caching options in Sharing settings. **Risk:** Clients may download more from the internet. ([documented](https://support.apple.com/guide/mac-help/mchleaf1e61d))
- If many clients overload one Mac, add another content cache. **Risk:** Needs another Mac, probably with enough free storage. ([documented](https://support.apple.com/guide/deployment/dep0504346e1))
- If caching does not work, read the unified log with the predicate subsystem == "com.apple.AssetCache". Registration entries show the public IP address and other known caches. **Risk:** Changes nothing, but check the output for network addresses before you share it. ([reported](https://eclecticlight.co/2021/06/15/inside-the-content-caching-server-performance-and-troubleshooting/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 12, among them private user data (1), protected system storage (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AssetCache.builtin`, `com.apple.AssetCache.builtin.CacheDelete`, `com.apple.AssetCacheC.builtin`.
- **Network:** It registers at lcdn-registration.apple.com (TCP 443), gets its configuration from suconfig.apple.com (TCP 80), sends usage reports to xp-cdn.apple.com (TCP 443), and contacts Apple's content hosts. It listens for local clients on a TCP port that is random by default.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.containers`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `AvpFairPlayUserClient.access`, `com.apple.application-identifier`, `com.apple.private.AssetCacheServices.Manager`, `com.apple.private.AssetCacheServices.Tetherator`, `com.apple.private.container.access`, `com.apple.private.security.protected-system-container`

</details>

## Files

- `/Library/Application Support/Apple/AssetCache/Data`: Default store for cached content. The location can be changed. ([source](https://support.apple.com/guide/deployment/dep163612d39))
- `/Library/Application Support/Apple/AssetCache/Metrics`: SQLite statistics database that keeps rows for 30 days and stays here even if the cached content is moved. ([source](https://support.apple.com/guide/deployment/dep0504346e1))
- `/Library/Preferences/com.apple.AssetCache.plist`: Configuration preferences, per the man page.

## Management profile keys

- `com.apple.AssetCache.managed: AutoActivation`: Turns on content caching automatically. Users cannot turn the service off. ([source](https://support.apple.com/guide/deployment/dep163612d39))
- `com.apple.AssetCache.managed: CacheLimit`: Sets the maximum cache size in bytes. ([source](https://support.apple.com/guide/deployment/dep163612d39))
- `com.apple.configuration.content-cache.settings`: Declarative configuration for Content Caching, available from macOS 27.0. ([source](https://developer.apple.com/documentation/devicemanagement/contentcaching.md))

## launchd jobs

- `com.apple.AssetCache.builtin` (daemon): `/System/Library/LaunchDaemons/com.apple.AssetCache.builtin.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Content caching metrics (Apple Platform Deployment)](https://support.apple.com/guide/deployment/dep0504346e1) (support.apple.com): Apple's guide to measuring cache load, clients, storage and network use, with thresholds for adding caches.
2. [Inside the Content Caching server: performance and troubleshooting](https://eclecticlight.co/2021/06/15/inside-the-content-caching-server-performance-and-troubleshooting/) (eclecticlight.co, 2021-06-15): Explains the service's log entries, including client requests, registration and periodic status summaries.
3. [A brief history of content caching services](https://eclecticlight.co/2025/09/27/a-brief-history-of-content-caching-services/) (eclecticlight.co, 2025-09-27): Traces content caching from Mac OS X Server onward, including 2022 problems with XProtect updates.

## Not known yet

- Result of removing it

## Discuss AssetCache

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCache](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCache%3A%20&process=AssetCache) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCache%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcache.md)
