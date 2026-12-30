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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/assetcacheagent)

## What you can do

- To see what the agent did, run: log show --last 1d --predicate 'subsystem == "com.apple.AssetCache" AND category == "Agent"' **Risk:** None; it only reads the log. (documented)
- To stop alerts on a managed Mac, check the profile for DisplayAlerts and set it to false. **Risk:** No more alerts about exceptional cache conditions. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.AssetCache.managed.yaml), documented)
- If this Mac need not serve a cache, turn off Content Caching in System Settings \> General \> Sharing. **Risk:** Other devices lose cached content from this Mac. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl3b6c3720), documented)

## Is AssetCacheAgent a virus?

The genuine AssetCacheAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCache.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AssetCacheAgent/AssetCacheAgent`.

## Can I disable AssetCacheAgent?

- Content caching notifications would probably not appear. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Content Caching turns off the whole service, not only its notifications.

## What does AssetCacheAgent do?

This launchd agent runs as the logged-in user; its man page says it has no configuration options and should not be run by hand. The caching service has its own man page, AssetCache(8).

**Starts.** On demand.

**Connected with.** Content Caching (System Settings \> General \> Sharing), Notifications.

**History.** Apple's configuration schema says alerts are off by default in macOS 10.15 but still available through DisplayAlerts. The man page is dated March 30, 2017.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.notificationcenter-system`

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

1. [Content caching declarative configuration for Apple devices](https://support.apple.com/guide/deployment/depa23d42e67/web) (support.apple.com): Lists macOS 27 declarative settings for content caching, including alerts.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AssetCacheAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheAgent%3A%20&process=AssetCacheAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
