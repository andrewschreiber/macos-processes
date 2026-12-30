---
name: "AssetCacheSubscriber"
summary: "Probably lets a device management service configure a Mac's content cache declaratively and receive its status."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/AssetCacheSubscriber.xpc/Contents/MacOS/AssetCacheSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AssetCacheSubscriber

Probably lets a device management service configure a Mac's content cache declaratively and receive its status.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Content Caching, Declarative device management |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AssetCacheSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheSubscriber%3A%20&process=AssetCacheSubscriber) |

## What it does

This XPC service in Apple's private RemoteManagement framework holds private entitlements for managing AssetCacheServices and as a remote management subscriber, and probably applies the Content caching declarative configuration Apple documents for supervised Macs with macOS 27. No Apple page found names the process, so its role is inferred from its path, entitlements and frameworks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AssetCache.AssetCacheSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/AssetCacheSubscriber.xpc/Contents/MacOS/AssetCacheSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Declarative content caching settings from a management service would probably not be applied, and cache status might not be reported. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.AssetCacheServices.Manager`, `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `Deny activation (Content caching declarative configuration)`: Turns off content caching and overrides Auto activation. Apple does not say whether it stops this process. ([source](https://support.apple.com/guide/deployment/content-caching-declarative-configuration-depa23d42e67/web))
- `Auto activation (Content caching declarative configuration)`: Activates the content cache automatically when possible and prevents disabling it. ([source](https://support.apple.com/guide/deployment/content-caching-declarative-configuration-depa23d42e67/web))
- `Declarative status interval (Content caching declarative configuration)`: Sets the interval for status reports to the management service, from 60 to 86400 seconds. The default is 0 (off). ([source](https://support.apple.com/guide/deployment/content-caching-declarative-configuration-depa23d42e67/web))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AssetCacheSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about AssetCacheSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AssetCacheSubscriber%3A%20&process=AssetCacheSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AssetCacheSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assetcachesubscriber.md)
