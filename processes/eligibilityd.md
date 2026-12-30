---
name: "eligibilityd"
summary: "Works out which macOS features are available on this Mac. Apple says users should not launch it by hand."
summary_basis: documented
path: "/usr/libexec/eligibilityd"
kind: daemon
launchd_labels: ["com.apple.eligibilityd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# eligibilityd

Works out which macOS features are available on this Mac. Apple says users should not launch it by hand.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Apple Intelligence, iPhone Mirroring, Xcode code completion model |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about eligibilityd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eligibilityd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eligibilityd%3A%20&process=eligibilityd) |

## What it does

Launchd keeps it alive as a root daemon. A 2024 iOS analysis calls it the core of Apple's Eligibility system, weighing inputs such as device class, region code, language, billing country and located country, with rules in code and in a MobileAsset configuration file.

**History.** Its man page says it first appeared in macOS 14.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.eligibilityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/eligibilityd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 1.01 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Dependent features, such as Apple Intelligence or iPhone Mirroring, may probably show as unavailable or keep an old cached answer. (inferred)

## Why it gets busy

**Normal or not?** Developers often see "load\_eligibility\_plist: Failed to open" in the Xcode debugger. Forum users call it noise when the app still runs well, but one reported a black screen in the simulator alongside it.

## What it can reach

- **Entitlements:** 13, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.eligibilityd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.eligibilityd`, `com.apple.private.security.storage.os_eligibility.readwrite`

**Other:** `com.apple.duet.activityscheduler.allow`, `com.apple.private.InstallCoordination.allowed`, `com.apple.private.InstallCoordination.ignoreRemovability`, `com.apple.private.InstallCoordination.uninstall`, `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.appstored`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.private.security.daemon-container`, `com.apple.security.system-container`

</details>

## Files

- `/private/var/db/os_eligibility/eligibility.plist`: Cached results for each feature, according to an iOS analysis that does not cover macOS. ([source](https://hsu.cy/2024/09/ios-feature-regional-lockout/))
- `/private/var/MobileAsset/AssetsV2/com_apple_MobileAsset_OSEligibility/`: Holds the Config.plist rules that link inputs to features, per an iOS analysis; path not confirmed for macOS. ([source](https://hsu.cy/2024/09/ios-feature-regional-lockout/))

## launchd jobs

- `com.apple.eligibilityd` (daemon): `/System/Library/LaunchDaemons/com.apple.eligibilityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How iOS Restricts Features by Region: A Look at MobileGestalt and Eligibility](https://hsu.cy/2024/09/ios-feature-regional-lockout/) (hsu.cy, 2024-09-26): Lists inputs, feature code names and rule files for iOS, not macOS.
2. [plist failed to open after upgrading Xcode to Version 16.4 (16F6)](https://developer.apple.com/forums/thread/786561) (Apple Developer Forums, 2025-06): Discusses the missing eligibility.plist message in the simulator. Most replies treat it as noise.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss eligibilityd

Seen it use too much CPU, or know what is missing here? [Open an issue about eligibilityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eligibilityd%3A%20&process=eligibilityd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eligibilityd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/eligibilityd.md)
