---
name: "ANEStorageMaintainer"
summary: "Probably maintains the Apple Neural Engine's stored files, such as the cache of compiled machine learning models."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleNeuralEngine.framework/XPCServices/ANEStorageMaintainer.xpc/Contents/MacOS/ANEStorageMaintainer"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ANEStorageMaintainer

Probably maintains the Apple Neural Engine's stored files, such as the cache of compiled machine learning models.

macOS 13 to 27 · Macs and VMs · XPC service, runs as root or \_neuralengine

[Web page with charts](https://usesour.com/docs/macos/anestoragemaintainer)

## Is ANEStorageMaintainer a virus?

The genuine ANEStorageMaintainer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.private.ANEStorageMaintainer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleNeuralEngine.framework/XPCServices/ANEStorageMaintainer.xpc/Contents/MacOS/ANEStorageMaintainer`.

## What does ANEStorageMaintainer do?

This XPC service in Apple's private AppleNeuralEngine framework has entitlements for two protected storage areas: the Neural Engine model cache and the storage of triald. No Apple page describing it was found; one reverse engineering project labels the entitlement com.apple.private.ANEStorageMaintainer.allow as storage maintenance and cache cleanup, but does not show how the cleanup works.

**Starts.** No launchd job of its own: another program or the system starts it.

**History.** An entitlement database lists an executable with this name and the same three entitlements in iOS 18. Its first macOS version is not known.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (2). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.ane_model_cache`
- `com.apple.rootless.storage.triald`

**Other**

- `platform-application`

</details>

## Files

- `/Library/Caches/com.apple.aned`: Compiled model cache, seen on macOS 26.6.2. This process probably works on it, judging by its entitlement, but no source confirms the link. ([source](https://gist.github.com/andyoneal/f1227ad5a5583704bb75a49b703b180f))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [J's Entitlement DataBase](https://newosxbook.com/ent.php?exec=ANEStorageMaintainer&osVer=iOS18) (newosxbook.com): Lists the iOS 18 executable's entitlements for comparison with macOS.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ANEStorageMaintainer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ANEStorageMaintainer%3A%20&process=ANEStorageMaintainer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ANEStorageMaintainer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
