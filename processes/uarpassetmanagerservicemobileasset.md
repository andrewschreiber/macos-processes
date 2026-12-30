---
name: "UARPAssetManagerServiceMobileAsset"
summary: "Probably helps macOS find and download firmware for Apple accessories, such as AirPods, through Apple's MobileAsset system."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/UARPAssetManager.framework/XPCServices/UARPAssetManagerServiceMobileAsset.xpc/Contents/MacOS/UARPAssetManagerServiceMobileAsset"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UARPAssetManagerServiceMobileAsset

Probably helps macOS find and download firmware for Apple accessories, such as AirPods, through Apple's MobileAsset system.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Firmware updates for Apple accessories (probable) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPAssetManagerServiceMobileAsset](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPAssetManagerServiceMobileAsset%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPAssetManagerServiceMobileAsset%3A%20&process=UARPAssetManagerServiceMobileAsset) |

## What it does

This XPC service in Apple's private UARPAssetManager framework links the MobileAsset and SoftwareUpdate frameworks, and its entitlements cover certain asset types. The Apple Wiki, a community site, lists asset types named com.apple.MobileAsset.UARP plus a model number, and says the one for A3454 holds AirPods Max 2 firmware, but no source found describes this exact process, so its link to them is an inference.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UARPAssetManagerServiceMobileAsset"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UARPAssetManager.framework/XPCServices/UARPAssetManagerServiceMobileAsset.xpc/Contents/MacOS/UARPAssetManagerServiceMobileAsset`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably firmware update lookup or download for some Apple accessories; no source found confirms this. (inferred)

## What it can reach

- **Entitlements:** 15, among them kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its com.apple.security.network.client entitlement allows outgoing connections, probably for accessory firmware assets, but no source found confirms which servers it contacts.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.asset-access`, `com.apple.springboard.CFUserNotification`, `platform-application`

</details>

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
- Its files on disk

## Discuss UARPAssetManagerServiceMobileAsset

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPAssetManagerServiceMobileAsset](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPAssetManagerServiceMobileAsset%3A%20&process=UARPAssetManagerServiceMobileAsset) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPAssetManagerServiceMobileAsset%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpassetmanagerservicemobileasset.md)
