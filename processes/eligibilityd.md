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

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/eligibilityd)

## Normal or not?

Developers often see "load\_eligibility\_plist: Failed to open" in the Xcode debugger. Forum users call it noise when the app still runs well, but one reported a black screen in the simulator alongside it.

## Is eligibilityd a virus?

The genuine eligibilityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.eligibilityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/eligibilityd`.

## Can I disable eligibilityd?

- Dependent features, such as Apple Intelligence or iPhone Mirroring, may probably show as unavailable or keep an old cached answer. (inferred)

## What does eligibilityd do?

Launchd keeps it alive as a root daemon. A 2024 iOS analysis calls it the core of Apple's Eligibility system, weighing inputs such as device class, region code, language, billing country and located country, with rules in code and in a MobileAsset configuration file.

**Starts.** Restarted under conditions.

**Connected with.** Apple Intelligence, iPhone Mirroring, Xcode code completion model.

**History.** Its man page says it first appeared in macOS 14.4.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 1.01 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.eligibilityd`.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.eligibilityd`
- `com.apple.private.security.storage.os_eligibility.readwrite`

**Other**

- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.InstallCoordination.ignoreRemovability`
- `com.apple.private.InstallCoordination.uninstall`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.appstored`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.security.daemon-container`
- `com.apple.security.system-container`

</details>

## Files

- `/private/var/db/os_eligibility/eligibility.plist`: Cached results for each feature, according to an iOS analysis that does not cover macOS. ([source](https://hsu.cy/2024/09/ios-feature-regional-lockout/))
- `/private/var/MobileAsset/AssetsV2/com_apple_MobileAsset_OSEligibility/`: Holds the Config.plist rules that link inputs to features, per an iOS analysis; path not confirmed for macOS. ([source](https://hsu.cy/2024/09/ios-feature-regional-lockout/))

## launchd jobs

- `com.apple.eligibilityd` (daemon): `/System/Library/LaunchDaemons/com.apple.eligibilityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [How iOS Restricts Features by Region: A Look at MobileGestalt and Eligibility](https://hsu.cy/2024/09/ios-feature-regional-lockout/) (hsu.cy, 2024-09-26): Lists inputs, feature code names and rule files for iOS, not macOS.
2. [plist failed to open after upgrading Xcode to Version 16.4 (16F6)](https://developer.apple.com/forums/thread/786561) (Apple Developer Forums, 2025-06): Discusses the missing eligibility.plist message in the simulator. Most replies treat it as noise.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about eligibilityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=eligibilityd%3A%20&process=eligibilityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22eligibilityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
