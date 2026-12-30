---
name: "com.apple.MobileInstallationHelperService"
summary: "Probably helps Apple's app installer stage iPhone and iPad style app bundles and set their ownership before installation."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileInstallation.framework/XPCServices/com.apple.MobileInstallationHelperService.xpc/Contents/MacOS/com.apple.MobileInstallationHelperService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.MobileInstallationHelperService

Probably helps Apple's app installer stage iPhone and iPad style app bundles and set their ownership before installation.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | iOS Simulator in Xcode |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.MobileInstallationHelperService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileInstallationHelperService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileInstallationHelperService%3A%20&process=com.apple.MobileInstallationHelperService) |

## What it does

This XPC service sits inside Apple's private MobileInstallation framework, with no launchd job found on this system; a tvOS 13 header, which may differ from macOS 27.3, also lists methods to wipe the staging folder, migrate content and snapshot an app. Its entitlements here cover app containers and the protected storage of appinstalld and installcoordinationd.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileInstallationHelperService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileInstallation.framework/XPCServices/com.apple.MobileInstallationHelperService.xpc/Contents/MacOS/com.apple.MobileInstallationHelperService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.7 to 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- App installs into an iOS Simulator can fail. A developer's log paired a failed ownership transfer with "Couldn't communicate with a helper application". ([reported](https://developer.apple.com/forums/thread/123550))
- In x86sim, an unofficial simulator project, every app install failed on the iOS 27.2 runtime when launchd could not start it. ([reported](https://github.com/x86sim/x86sim/issues/279))

## Why it gets busy

- Probably an app install or update through the MobileInstallation framework. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 6, among them private user data (1), protected system storage (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.appinstalld`, `com.apple.private.security.storage.installcoordinationd`

**Other:** `com.apple.private.MobileContainerManager.allowed`, `com.apple.private.fpsd.client`, `com.apple.private.launchservices.cansetapplicationstrusted`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [install: every app fails with IXPlaceholder (IXErrorDomain code=2): MobileInstallationHelperService has no on-disk framework executable](https://github.com/x86sim/x86sim/issues/279) (GitHub, 2026-12-11): Logs and a cause for failed installs in an unofficial simulator project, not macOS itself.
2. [MobileInstallationHelperService.h](https://github.com/lechium/tvOS130Headers/blob/master/System/Library/PrivateFrameworks/MobileInstallation.framework/XPCServices/com.apple.MobileInstallationHelperService.xpc/MobileInstallationHelperService.h) (GitHub): Method names extracted from tvOS 13.
3. [Error installing into simulator: \_takeOwnershipOfInstallableContainingSymlink](https://developer.apple.com/forums/thread/123550) (Apple Developer Forums): Simulator install error log from macOS 10.14.6 with Xcode 11, and steps that did not help.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.MobileInstallationHelperService

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.MobileInstallationHelperService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileInstallationHelperService%3A%20&process=com.apple.MobileInstallationHelperService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileInstallationHelperService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.mobileinstallationhelperservice.md)
