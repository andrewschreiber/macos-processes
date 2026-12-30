---
name: "SCHelper"
summary: "Changes network and system configuration preferences for apps that cannot write those files, after checking the caller's authorization or entitlement."
summary_basis: documented
path: "/System/Library/Frameworks/SystemConfiguration.framework/Versions/A/Helpers/SCHelper"
kind: daemon
launchd_labels: ["com.apple.SCHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SCHelper

Changes network and system configuration preferences for apps that cannot write those files, after checking the caller's authorization or entitlement.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/schelper)

## Why it gets busy

- An app or tool with an authorization opens or reads system configuration preferences that it lacks permission to read directly. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/SCPOpen.c), documented)

**Normal or not?** It normally appears and then goes away: in Apple's source, its main loop wakes about every 15 seconds and it exits once no client sessions remain.

## Is SCHelper a virus?

The genuine SCHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SCHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/SystemConfiguration.framework/Versions/A/Helpers/SCHelper`.

## Can I disable SCHelper?

- Apps without direct file permission would probably fail to open protected network configuration preferences, even with an authorization. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/SCPOpen.c), inferred)

## What does SCHelper do?

It is the root side of Apple's SystemConfiguration framework, which passes it the work when an authorized app lacks file permission. Apple's source shows that it can open, read, lock, commit and apply preferences, refresh a network interface's configuration, and read, set or remove system keychain password items.

**Starts.** On demand.

**Connected with.** Network settings, Network locations, VPN configurations.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.SystemConfiguration.helper`.

## launchd jobs

- `com.apple.SCHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.SCHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [SCHelper\_server.c](https://github.com/apple-oss-distributions/configd/blob/main/SystemConfiguration.fproj/helper/SCHelper_server.c) (Apple open source on GitHub): Apple's source for the helper: accepted commands, access checks and denial log messages.
2. [SCHelper\_client.c](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/helper/SCHelper_client.c) (Apple open source on GitHub): How apps reach the helper, and the messages logged when it cannot be contacted or started.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SCHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SCHelper%3A%20&process=SCHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SCHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
