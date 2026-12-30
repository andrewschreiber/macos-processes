---
name: "wifianalyticsd"
summary: "Collects Wi-Fi diagnostic data. Logs also show it judging connection health and requesting a Wi-Fi rejoin after DNS trouble."
summary_basis: reported
path: "/usr/libexec/wifianalyticsd"
kind: daemon
launchd_labels: ["com.apple.wifianalyticsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# wifianalyticsd

Collects Wi-Fi diagnostic data. Logs also show it judging connection health and requesting a Wi-Fi rejoin after DNS trouble.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Wi-Fi |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about wifianalyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifianalyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifianalyticsd%3A%20&process=wifianalyticsd) |

## What it does

In user logs from February 2025, a recovery engine inside this root daemon recommended "Reassoc" for DNS symptoms. It links Apple's WiFiAnalytics, CoreAnalytics and Core ML frameworks, but no Apple document describing its purpose was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifianalyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wifianalyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.wifianalyticsd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## Why it gets busy

- airportd connects to its Mach service, and launchd starts it. ([reported](https://developer.apple.com/forums/thread/773863))
- DNS trouble on Wi-Fi makes it check the connection and decide whether to reassociate. ([reported](https://developer.apple.com/forums/thread/773873), not rechecked)

## What it can reach

- **Entitlements:** 27, among them credentials and keys (2), kernel and hardware (4), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.wifianalyticsd`, `com.apple.wifianalyticsd.devicestore`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.corecapture.manager-access`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.profiled-access`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.corewifi.internal`, `com.apple.private.wifivelocity`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.hardened-process.hardened-heap`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.symptom_diagnostics.report`, `com.apple.wifi.manager-access`, `com.apple.wlan.authentication`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/root/Library/Application Support/com.apple.wifianalyticsd/WiFiNetworkStoreModel.sqlite`: From an iOS forensics list that links to an iLEAPP parser for this store; not confirmed on macOS. ([source](https://github.com/RealityNet/iOS-Forensics-References/blob/main/README.md))
- `/root/Library/Application Support/com.apple.wifianalyticsd/DeviceAnalyticsModel.sqlite`: From the same iOS list, which does not describe its contents; not confirmed on macOS. ([source](https://github.com/RealityNet/iOS-Forensics-References/blob/main/README.md))

## launchd jobs

- `com.apple.wifianalyticsd` (daemon): `/System/Library/LaunchDaemons/com.apple.wifianalyticsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [wifiNetworkStoreModel.py](https://github.com/abrignoni/iLEAPP/blob/main/scripts/artifacts/wifiNetworkStoreModel.py) (GitHub (iLEAPP), 2026-12-21): For forensic examiners: the network store's tables and fields, and the limits of reading them.
2. [\[MacOS\] regular disconnections in enterprise network](https://developer.apple.com/forums/thread/773863) (Apple Developer Forums, 2025-02): Logs show airportd starting it. The poster says killing and disabling it did not help. Apple's reply gives no cause.
3. [MacOS regular wireless network disconnections](https://developer.apple.com/forums/thread/773873) (Apple Developer Forums, 2025-02): Duplicate post by the same author, with extra log lines showing the reassociation request.

## Not known yet

- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss wifianalyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about wifianalyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifianalyticsd%3A%20&process=wifianalyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifianalyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wifianalyticsd.md)
