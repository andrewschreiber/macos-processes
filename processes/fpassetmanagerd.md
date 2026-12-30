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

| | |
|---|---|
| Kind | daemon |
| Runs as | \_fpsd |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about fpassetmanagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fpassetmanagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fpassetmanagerd%3A%20&process=fpassetmanagerd) |

## What it does

It runs as \_fpsd and stores data under /private/var/db/fpsd. Strings in a macOS 27.0 beta build show that it checks signatures before reading an asset and answers asset requests over XPC; Apple has no man page for it.

**History.** Its version went from 1.5 to 2.0 between macOS 27.0 beta builds 26A5378n and 26A5388g, replacing a single index with several asset bundles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fpassetmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fpassetmanagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Retrieval of certificate information at boot, a background task named in the binary. ([reported](https://github.com/blacktop/ipsw-diffs/blob/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))
- A periodic refresh of its asset bundles, which the system can end when its time expires. ([reported](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))
- A first download when no bundle is installed. ([reported](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md))

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fpassetmanagerd`.
- **Network:** A macOS 27.0 beta build contains separate production and internal HTTPS addresses for certificate information, on silverbullet-external.itunes.apple.com and silverbullet-itms7.itunes.apple.com. Which host a released Mac contacts is not confirmed.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.fpsd`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.duet.activityscheduler.allow`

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fpassetmanagerd.md, macOS 27.0 26A5378n vs 26A5388g](https://github.com/blacktop/ipsw-diffs/blob/main/macOS/27_0_26A5378n_vs_27_0_26A5388g/MACHOS/filesystem/usr/libexec/fpassetmanagerd.md) (GitHub (blacktop/ipsw-diffs)): Shows log messages, file paths, server addresses and XPC methods that changed between two beta builds.
2. [fpassetmanagerd.md sandbox profile, iOS 27.0 24A5380h vs 24A5390f](https://raw.githubusercontent.com/blacktop/ipsw-diffs/main/iOS/27_0_24A5380h_vs_27_0_24A5390f/SANDBOX/Protobox-Autobox/fpassetmanagerd.md) (GitHub (blacktop/ipsw-diffs)): Shows sandbox rule changes for the iOS version, not the macOS profile.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss fpassetmanagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about fpassetmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fpassetmanagerd%3A%20&process=fpassetmanagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fpassetmanagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fpassetmanagerd.md)
