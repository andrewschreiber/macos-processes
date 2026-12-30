---
name: "weatherd"
summary: "Probably the background service behind Apple's Weather features; appears to handle forecasts, weather alerts and apps' WeatherKit requests."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/WeatherDaemon.framework/weatherd"
kind: agent
launchd_labels: ["com.apple.weatherd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# weatherd

Probably the background service behind Apple's Weather features; appears to handle forecasts, weather alerts and apps' WeatherKit requests.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Weather app, Severe weather and next-hour precipitation notifications, Apps that use WeatherKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about weatherd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22weatherd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=weatherd%3A%20&process=weatherd) |

## What it does

A launchd agent from Apple's private WeatherDaemon framework, it runs as the logged-in user, with services for predicted locations and a database and entitlements for push connections, time-sensitive notifications and locations of interest. Apple has no man page for it, so its exact duties are read from these names.

**History.** Not new in macOS 27: an April 2023 forum post lists weatherd at the same path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.weatherd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/WeatherDaemon.framework/weatherd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably WeatherKit requests from other apps, because its launchd job provides the com.apple.weatherd.weatherkit service. (inferred)
- Probably weather notifications: its launchd job receives Weather push messages and is the notification delegate for com.apple.weather. (inferred)

**Supported way to turn it off.** No single switch was found. Alerts, per location: Weather \> Settings \> Notifications. Location access: System Settings \> Privacy & Security \> Location Services \> Weather.

## Why it gets busy

- Internet connections: one user listed weatherd among Apple background processes that kept trying to connect. ([reported](https://discuss.privacyguides.net/t/blocked-internet-access-to-macos-daemons-agents/12223))
- Probably weather alerts, which Weather can send for each saved location; its launchd job has push and notification services. (inferred)

## What it can reach

- **Entitlements:** 22, among them protected system storage (1), credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.aps.weather`, `com.apple.usernotifications.delegate.com.apple.weather`, `com.apple.weatherd.database`.
- **Network:** Apple says the Weather app sends it your current or followed location for forecasts, not linked to your identity. Regions with severe weather alerts on are also sent and can be linked to your Apple Account. Apple does not say which process makes these requests, but a user's firewall list shows weatherd trying to connect to the internet.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Weather`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`, `com.apple.private.network.socket-delegate`

**Other:** `adi-client`, `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.developer.usernotifications.time-sensitive`, `com.apple.locationd.effective_bundle`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.ts.geoservices`, `com.apple.security.ts.springboard-services`, `com.apple.security.ts.tmpdir`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.weatherd` (agent): `/System/Library/LaunchAgents/com.apple.weatherd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WeatherKit suddenly returning JWT errors - no changes](https://developer.apple.com/forums/thread/789157) (Apple Developer Forums, 2025-06): Developers compare WeatherDaemon sign-in errors on iOS 18.5. One workaround helped its author but failed for another developer.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss weatherd

Seen it use too much CPU, or know what is missing here? [Open an issue about weatherd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=weatherd%3A%20&process=weatherd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22weatherd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/weatherd.md)
