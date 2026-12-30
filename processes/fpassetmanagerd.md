---
name: "fpassetmanagerd"
summary: "Probably fetches and stores signed asset bundles, including certificate information, for FairPlay, Apple's copy protection system for media and apps."
summary_basis: inferred
path: "/usr/libexec/fpassetmanagerd"
kind: daemon
launchd_labels: ["com.apple.fpassetmanagerd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fpassetmanagerd

Probably fetches and stores signed asset bundles, including certificate information, for FairPlay, Apple's copy protection system for media and apps.

macOS 27 · Macs and VMs · daemon, runs as \_fpsd

[Web page with charts](https://usesour.com/docs/macos/fpassetmanagerd)

## Why it gets busy

- Retrieval of certificate information at boot, a background task named in the binary. ([github.com](https://github.com/blacktop/ipsw-diffs/blob/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md), reported)
- A periodic refresh of its asset bundles, which the system can end when its time expires. ([raw.githubusercontent.com](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md), reported)
- A first download when no bundle is installed. ([raw.githubusercontent.com](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md), reported)

## Is fpassetmanagerd a virus?

The genuine fpassetmanagerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.fpassetmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fpassetmanagerd`.

## What does fpassetmanagerd do?

It runs as \_fpsd and stores data under /private/var/db/fpsd. Strings in a macOS 27.0 beta build show that it checks signatures before reading an asset and answers asset requests over XPC; Apple has no man page for it.

**Starts.** On demand.

**History.** Its version went from 1.5 to 2.0 between macOS 27.0 beta builds 26A5378n and 26A5388g, replacing a single index with several asset bundles.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fpassetmanagerd`.
- **Network:** A macOS 27.0 beta build contains separate production and internal HTTPS addresses for certificate information, on silverbullet-external.itunes.apple.com and silverbullet-itms7.itunes.apple.com. Which host a released Mac contacts is not confirmed.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.fpsd`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.duet.activityscheduler.allow`

</details>

## Files

- `/private/var/db/fpsd/dvp/fpassetmanager/fps/cert_info/`: Certificate information folder, seen in strings of a macOS 27.0 beta build. ([source](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))
- `/private/var/db/fpsd/dvp/fpassetmanager/fps/cert_info/current_bundle.dat`: By its name, the bundle in use, with metadata in bundle\_metadata.plist. ([source](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))
- `/private/var/db/fpsd/dvp/fpassetmanager/fps/cert_info/staging_bundle.dat`: By its name, a bundle not yet in use, with metadata in staging\_metadata.plist. ([source](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))

## launchd jobs

- `com.apple.fpassetmanagerd` (daemon): `/System/Library/LaunchDaemons/com.apple.fpassetmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fpassetmanagerd.md, macOS 27.0 26A5378n vs 26A5388g](https://github.com/blacktop/ipsw-diffs/blob/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md) (GitHub (blacktop/ipsw-diffs)): Shows log messages, file paths, server addresses and XPC methods that changed between two beta builds.
2. [fpassetmanagerd.md sandbox profile, iOS 27.0 24A5380h vs 24A5390f](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/iOS/27_0_24A5380h_vs_27_0_24A5390f/SANDBOX/Protobox-Autobox/fpassetmanagerd.md) (GitHub (blacktop/ipsw-diffs)): Shows sandbox rule changes for the iOS version, not the macOS profile.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about fpassetmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fpassetmanagerd%3A%20&process=fpassetmanagerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fpassetmanagerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
