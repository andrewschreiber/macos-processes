---
name: "amsondevicestoraged"
summary: "Probably manages encrypted on-device databases for Apple's media services software. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/OnDeviceStorage.framework/Support/amsondevicestoraged"
kind: agent
launchd_labels: ["com.apple.amsondevicestoraged"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# amsondevicestoraged

Probably manages encrypted on-device databases for Apple's media services software. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about amsondevicestoraged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsondevicestoraged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsondevicestoraged%3A%20&process=amsondevicestoraged) |

## What it does

A launchd agent from Apple's private OnDeviceStorage framework, it runs as the logged-in user, links AppleMediaServices and has entitlements for SQLite encryption, iCloud containers, push connections and background activity scheduling. An unsourced page by the maker of the Bytetally network monitor says, unconfirmed, that it handles database access credentials, size limits, expiry and removal of data after apps are uninstalled.

**History.** Its logging subsystem was present in macOS 15.4.1; no source found says which release first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.amsondevicestoraged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/OnDeviceStorage.framework/Support/amsondevicestoraged`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.9 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.39 s in the first hour after startup |
| Wakeups, idle desktop | 265 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Scheduled launchd maintenance, roughly daily and weekly, according to an unsourced third-party page. ([reported](https://bytetally.app/en/process/amsondevicestoraged/))

## What it can reach

- **Entitlements:** 27, among them credentials and keys (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.amsondevicestoraged.xpc`, `com.apple.aps.amsondevicestoraged`, `com.apple.servicesanalytics.xpc`.
- **Network:** One Little Snitch user reported in December 2025 that it tried to contact bag.itunes.apple.com. A third-party page says it fetches an Apple Media Services configuration file, called a bag.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.icloud-account-access`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.authkit.client.internal`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.jetpackassetd`, `com.apple.private.jetpackassetd.system-client`, `com.apple.private.logging.diagnostic`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.spaceattribution.private`, `com.apple.symptom_analytics.query`, `fairplay-client`

</details>

## Files

- `/System/Library/Preferences/Logging/Subsystems/com.apple.amsondevicestoraged.plist`: System file that configures unified logging for its subsystem, listed on macOS 15.4.1. ([source](https://derflounder.wordpress.com/2025/05/05/accessing-subsystem-logging-configurations-used-by-the-macos-unified-logging-on-macos-sequoia/))

## launchd jobs

- `com.apple.amsondevicestoraged` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.amsondevicestoraged.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss amsondevicestoraged

Seen it use too much CPU, or know what is missing here? [Open an issue about amsondevicestoraged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsondevicestoraged%3A%20&process=amsondevicestoraged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsondevicestoraged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/amsondevicestoraged.md)
