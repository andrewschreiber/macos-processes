---
name: "EAUpdaterService"
summary: "Probably updates the firmware of accessories that use Apple's External Accessory framework; Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/EAUpdaterService.xpc/Contents/MacOS/EAUpdaterService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# EAUpdaterService

Probably updates the firmware of accessories that use Apple's External Accessory framework; Apple does not document it.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_accessoryupdater

[Web page with charts](https://usesour.com/docs/macos/eaupdaterservice)

## Is EAUpdaterService a virus?

The genuine EAUpdaterService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileAccessoryUpdater.EAUpdaterService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/EAUpdaterService.xpc/Contents/MacOS/EAUpdaterService`.

## Can I disable EAUpdaterService?

- Some external accessories would probably not get firmware updates. (inferred)

## What does EAUpdaterService do?

This XPC service in Apple's private MobileAccessoryUpdater framework, with no launchd job of its own found, links ExternalAccessory, CoreUARP and MobileAssetUpdater, which suggests that it finds accessories, gets firmware as downloadable assets and passes it on. Its entitlements include one named for showing all external accessories and one listing the asset types it may access.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 6, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.externalaccessory.showallaccessories`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about EAUpdaterService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=EAUpdaterService%3A%20&process=EAUpdaterService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22EAUpdaterService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
