---
name: "AssetCacheAgent"
summary: "Shows notifications from macOS content caching, which keeps local copies of Apple downloads for devices on your network."
summary_basis: documented
path: "/usr/libexec/AssetCacheAgent/AssetCacheAgent"
kind: agent
launchd_labels: ["com.apple.AssetCache.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCacheAgent

Shows notifications from macOS content caching, which keeps local copies of Apple downloads for devices on your network.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Content Caching (System Settings \> General \> Sharing), Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about AssetCacheAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheAgent%3A%20&process=AssetCacheAgent) |

## What it does

This launchd agent runs as the logged-in user; its man page says it has no configuration options and should not be run by hand. The caching service has its own man page, AssetCache(8).

**History.** Apple's configuration schema says alerts are off by default in macOS 10.15 but still available through DisplayAlerts. The man page is dated March 30, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCache.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AssetCacheAgent/AssetCacheAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Content caching notifications would probably not appear. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Content Caching turns off the whole service, not only its notifications.

## What you can do

- To see what the agent did, run: log show --last 1d --predicate 'subsystem == "com.apple.AssetCache" AND category == "Agent"' **Risk:** None; it only reads the log. (documented)
- To stop alerts on a managed Mac, check the profile for DisplayAlerts and set it to false. **Risk:** No more alerts about exceptional cache conditions. ([documented](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml))
- If this Mac need not serve a cache, turn off Content Caching in System Settings \> General \> Sharing. **Risk:** Other devices lose cached content from this Mac. ([documented](https://support.apple.com/guide/mac-help/mchl3b6c3720))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`

</details>

## Management profile keys

- `DisplayAlerts (com.apple.AssetCache.managed)`: If true, exceptional conditions appear as system notifications. Defaults to false; available since macOS 10.15. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml))
- `AutoActivation (com.apple.AssetCache.managed)`: If true, macOS turns on the cache when possible and prevents disabling it. Removing the profile does not turn it off. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml))
- `allowContentCaching (com.apple.applicationaccess)`: If false, disables content caching. Defaults to true; not supported on the user channel. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AssetCache.agent` (agent): `/System/Library/LaunchAgents/com.apple.AssetCache.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Content caching declarative configuration for Apple devices](https://support.apple.com/guide/deployment/depa23d42e67/web) (support.apple.com): Lists macOS 27 declarative settings for content caching, including alerts.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss AssetCacheAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCacheAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheAgent%3A%20&process=AssetCacheAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcacheagent.md)
