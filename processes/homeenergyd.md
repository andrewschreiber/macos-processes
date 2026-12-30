---
name: "homeenergyd"
summary: "Apple's Home Energy Daemon manages home energy and its interaction with Home, according to its man page."
summary_basis: documented
path: "/System/iOSSupport/System/Library/PrivateFrameworks/HomeEnergyDaemon.framework/Support/homeenergyd"
kind: agent
launchd_labels: ["com.apple.homeenergyd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# homeenergyd

Apple's Home Energy Daemon manages home energy and its interaction with Home, according to its man page.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Home app: Energy, Grid Forecast, Electricity usage and rates from a connected utility account, EnergyKit |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about homeenergyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22homeenergyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=homeenergyd%3A%20&process=homeenergyd) |

## What it does

This launchd agent runs as the logged-in user, and Apple says users should not launch it manually. It probably stores and serves the data behind EnergyKit, Apple's framework for grid forecasts and home electricity insights, and the Home app's Energy section.

**History.** The man page says it first appeared in macOS 14.0, but the FreeBSD manual page archive also lists the page under macOS 13.6.5.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.homeenergyd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/iOSSupport/System/Library/PrivateFrameworks/HomeEnergyDaemon.framework/Support/homeenergyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Home app energy features, such as Grid Forecast and electricity usage, would probably stop updating. (inferred)
- Apps that use EnergyKit would probably lose access to its data, because this process registers the EnergyKit store services. (inferred)

**Supported way to turn it off.** Home app \> More \> Home Settings \> Energy: turn off Show Grid Forecast, or click the electricity account, then Disconnect Account to unlink a utility. Apple does not say whether this stops the process.

## Why it gets busy

- Probably the periodic download of electricity usage and billing data when a utility account is connected. ([inferred](https://www.apple.com/legal/privacy/data/en/home-electricity/))

**Normal or not?** Apple's copy runs from /System/iOSSupport/System/Library/PrivateFrameworks/HomeEnergyDaemon.framework/Support/. A program running from ~/Library/Caches/homeenergyd/com.apple.homeenergyd is not Apple's daemon; Huntress lists a Mac stealer using that path.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, `kTCCServiceWillow`.
- **Entitlements:** 52, among them private user data (1), credentials and keys (3), kernel and hardware (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.homeenergyd`, `com.apple.energykit.localStore`, `com.apple.energykit.privateStore`.
- **Network:** Its entitlements cover HomeKit, Apple push notifications, iCloud (CloudKit) and WeatherKit. It probably also does the periodic downloads of utility usage and billing data from Apple's servers, but Apple does not name the process.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.explicitCodeOperationURL`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.private.network.system-token-fetch`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.chrono.invalidate-timelines`, `com.apple.chronoservices`, `com.apple.developer.homekit`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.developer.weatherkit`, `com.apple.duet.activityscheduler.allow`, `com.apple.homekit.private-spi-access`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.spectator`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.home.hindsight.read`, `com.apple.private.home.hindsight.write`, `com.apple.private.homekit`, `com.apple.private.homekit.home-location`, `com.apple.private.homekit.location`, `com.apple.private.homekit.multi-user.setup`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.system-info`, `com.apple.security.ts.tmpdir`

</details>

## launchd jobs

- `com.apple.homeenergyd` (agent): `/System/Library/LaunchAgents/com.apple.homeenergyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to fix 'homeenergyd quit unexpectedly…](https://web.archive.org/web/20261114024529/https://discussions.apple.com/thread/256186741) (Apple Community, 2025, archived copy): One user's repeated crash pop-ups on macOS 15.7 after a downgrade from Tahoe. Seen only in search results.

## Not known yet

- Result of removing it
- Fixes specific to this process
- Its files on disk

## Discuss homeenergyd

Seen it use too much CPU, or know what is missing here? [Open an issue about homeenergyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=homeenergyd%3A%20&process=homeenergyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22homeenergyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/homeenergyd.md)
