---
name: "ThunderboltAccessoryUpdaterService"
summary: "Helper in Apple's private MobileAccessoryUpdater framework that probably installs firmware updates on Thunderbolt accessories."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/ThunderboltAccessoryUpdaterService.xpc/Contents/MacOS/ThunderboltAccessoryUpdaterService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ThunderboltAccessoryUpdaterService

Helper in Apple's private MobileAccessoryUpdater framework that probably installs firmware updates on Thunderbolt accessories.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/thunderboltaccessoryupdaterservice)

## Why it gets busy

- Probably a firmware check or update for a connected accessory. (inferred)

## Is ThunderboltAccessoryUpdaterService a virus?

The genuine ThunderboltAccessoryUpdaterService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileAccessoryUpdater.ThunderboltAccessoryUpdaterService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/ThunderboltAccessoryUpdaterService.xpc/Contents/MacOS/ThunderboltAccessoryUpdaterService`.

## Can I disable ThunderboltAccessoryUpdaterService?

- Probably macOS firmware updates for Thunderbolt accessories; which ones depend on it is not known. (inferred)

## What does ThunderboltAccessoryUpdaterService do?

This XPC service is started by another process when needed, with no launchd job recorded here, and its entitlements cover Thunderbolt, USB-C, certain downloadable system assets and writing to NVRAM, which fits firmware updates. Apple has no man page for it, and we found no Apple page that names it or lists the accessories it handles.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Thunderbolt accessories.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.nvram-write-access`

**Other**

- `com.apple.ThunderboltEntitlement`
- `com.apple.USBCEntitlement`
- `com.apple.private.assets.accessible-asset-types`

</details>

## Security history

- [CVE-2024-54536](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to edit NVRAM variables. Apple names the parent component, not this service. Apple names the component MobileAccessoryUpdater, not this process.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ThunderboltAccessoryUpdaterService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ThunderboltAccessoryUpdaterService%3A%20&process=ThunderboltAccessoryUpdaterService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ThunderboltAccessoryUpdaterService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
