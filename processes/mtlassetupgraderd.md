---
name: "MTLAssetUpgraderD"
summary: "Recompiles apps' Metal binary archives (precompiled GPU code) in the background to match this Mac's GPU and macOS version."
summary_basis: documented
path: "/usr/libexec/MTLAssetUpgraderD"
kind: agent
launchd_labels: ["com.apple.MTLAssetUpgraderD"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MTLAssetUpgraderD

Recompiles apps' Metal binary archives (precompiled GPU code) in the background to match this Mac's GPU and macOS version.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Metal graphics, Apps and games that ship precompiled Metal GPU code, macOS updates, App installation |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about MTLAssetUpgraderD](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MTLAssetUpgraderD%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MTLAssetUpgraderD%3A%20&process=MTLAssetUpgraderD) |

## What it does

A launchd agent for the logged-in user; its man page says users should not start it manually. Apple's WWDC22 session does not name this process, but the job it describes matches the man page.

**History.** The man page, dated February 9, 2022, gives macOS 13.0 and iOS 16.0 as the first versions, but that line names a different process, mtlregistrationd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MTLAssetUpgraderD"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/MTLAssetUpgraderD`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, Metal archives stay built for an older macOS version or GPU, so affected apps may have to compile GPU code while running. (inferred)

## Why it gets busy

- Probably after a macOS update, when Apple says Metal upgrades binary archives in the background. ([inferred](https://developer.apple.com/videos/play/wwdc2022/10102/))
- Probably after installing an app that ships Metal binary archives, which Apple says are also upgraded at install time. ([inferred](https://developer.apple.com/videos/play/wwdc2022/10102/))

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.MTLAssetUpgraderD`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.MTLAssetUpgraderD` (agent): `/System/Library/LaunchAgents/com.apple.MTLAssetUpgraderD.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Target and optimize GPU binaries with Metal 3](https://developer.apple.com/videos/play/wwdc2022/10102/) (developer.apple.com, 2022): Apple explains how developers build Metal binary archives and when the system upgrades them, without naming the process.
2. [Photoshop 23 mit OCLP startet nicht MTLAssetUpgraderD crashes](https://www.hackintosh-forum.de/forum/thread/58831-photoshop-23-mit-oclp-startet-nicht-mtlassetupgraderd-crashes/) (hackintosh-forum.de): German thread: crash message and Photoshop launch failure on an unsupported Mac running Ventura via OpenCore Legacy Patcher.
3. [MTLAssetUpgraderD quit unexpectedly](https://forums.macrumors.com/threads/mtlassetupgraderd-quit-unexpectedly.2390389/) (forums.macrumors.com): User thread about this process's crash message.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MTLAssetUpgraderD

Seen it use too much CPU, or know what is missing here? [Open an issue about MTLAssetUpgraderD](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MTLAssetUpgraderD%3A%20&process=MTLAssetUpgraderD) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MTLAssetUpgraderD%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mtlassetupgraderd.md)
