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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Network settings, Network locations, VPN configurations |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SCHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SCHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SCHelper%3A%20&process=SCHelper) |

## What it does

It is the root side of Apple's SystemConfiguration framework, which passes it the work when an authorized app lacks file permission. Apple's source shows that it can open, read, lock, commit and apply preferences, refresh a network interface's configuration, and read, set or remove system keychain password items.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SCHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/SystemConfiguration.framework/Versions/A/Helpers/SCHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps without direct file permission would probably fail to open protected network configuration preferences, even with an authorization. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/SCPOpen.c))

## Why it gets busy

- An app or tool with an authorization opens or reads system configuration preferences that it lacks permission to read directly. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/SCPOpen.c))

**Normal or not?** It normally appears and then goes away: in Apple's source, its main loop wakes about every 15 seconds and it exits once no client sessions remain.

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.SystemConfiguration.helper`.

## launchd jobs

- `com.apple.SCHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.SCHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SCHelper\_server.c](https://github.com/apple-oss-distributions/configd/blob/main/SystemConfiguration.fproj/helper/SCHelper_server.c) (Apple open source on GitHub): Apple's source for the helper: accepted commands, access checks and denial log messages.
2. [SCHelper\_client.c](https://raw.githubusercontent.com/apple-oss-distributions/configd/main/SystemConfiguration.fproj/helper/SCHelper_client.c) (Apple open source on GitHub): How apps reach the helper, and the messages logged when it cannot be contacted or started.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss SCHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about SCHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SCHelper%3A%20&process=SCHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SCHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/schelper.md)
