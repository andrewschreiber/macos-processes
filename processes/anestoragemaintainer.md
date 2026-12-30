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

| | |
|---|---|
| Kind | XPC service |
| Runs as | root, \_neuralengine |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about ANEStorageMaintainer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ANEStorageMaintainer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ANEStorageMaintainer%3A%20&process=ANEStorageMaintainer) |

## What it does

This XPC service in Apple's private AppleNeuralEngine framework has entitlements for two protected storage areas: the Neural Engine model cache and the storage of triald. No Apple page describing it was found; one reverse engineering project labels the entitlement com.apple.private.ANEStorageMaintainer.allow as storage maintenance and cache cleanup, but does not show how the cleanup works.

**History.** An entitlement database lists an executable with this name and the same three entitlements in iOS 18. Its first macOS version is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.private.ANEStorageMaintainer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleNeuralEngine.framework/XPCServices/ANEStorageMaintainer.xpc/Contents/MacOS/ANEStorageMaintainer`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3, among them protected system storage (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.ane_model_cache`, `com.apple.rootless.storage.triald`

**Other:** `platform-application`

</details>

## Files

- `/Library/Caches/com.apple.aned`: Compiled model cache, seen on macOS 26.6.2. This process probably works on it, judging by its entitlement, but no source confirms the link. ([source](https://gist.github.com/andyoneal/f1227ad5a5583704bb75a49b703b180f))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [J's Entitlement DataBase](https://newosxbook.com/ent.php?exec=ANEStorageMaintainer&osVer=iOS18) (newosxbook.com): Lists the iOS 18 executable's entitlements for comparison with macOS.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss ANEStorageMaintainer

Seen it use too much CPU, or know what is missing here? [Open an issue about ANEStorageMaintainer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ANEStorageMaintainer%3A%20&process=ANEStorageMaintainer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ANEStorageMaintainer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/anestoragemaintainer.md)
