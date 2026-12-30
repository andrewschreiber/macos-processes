---
name: "mobiletimerd"
summary: "Manages alarms and timers and is responsible for showing their notifications."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MobileTimer.framework/Executables/mobiletimerd"
kind: agent
launchd_labels: ["com.apple.mobiletimerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobiletimerd

Manages alarms and timers and is responsible for showing their notifications.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mobiletimerd)

## Why it gets busy

- Memory: a very large com.apple.mobiletimerd.plist, because old timer entries are not removed. In one case a file of nearly 7 MB went with the process passing its 15 MB limit at startup. ([eclecticlight.co](https://eclecticlight.co/2025/11/14/how-the-clock-hoards-timers-until-it-breaks/), reported)

**Normal or not?** Its preferences file is normally a few KB. Several MB plus an empty Timers view points to the timer buildup bug, reported in macOS Sequoia and Tahoe.

## What you can do

- If the Timers view is empty, quit Clock and remove com.apple.mobiletimerd.plist from ~/Library/Preferences. **Risk:** Removes settings from previous timers. Temporary, as entries build up again; one user saw old entries return. ([eclecticlight.co](https://eclecticlight.co/2026/04/17/five-months-later-and-the-clock-app-still-has-an-obvious-bug/), reported)

## Is mobiletimerd a virus?

The genuine mobiletimerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobiletimerd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileTimer.framework/Executables/mobiletimerd`.

## Can I disable mobiletimerd?

- The Clock app's Timers view is empty and timers cannot be used. ([eclecticlight.co](https://eclecticlight.co/2025/11/14/how-the-clock-hoards-timers-until-it-breaks/), reported)
- Alarm and timer notifications would probably not appear, as the man page makes this process responsible for them. (inferred)

## What does mobiletimerd do?

It runs as a background agent for the logged-in user, separate from the Clock app. Its launchd job offers separate services for alarms, timers, stopwatches, sessions and AlarmKit.

**Starts.** At login.

**Connected with.** Clock app alarms, Clock app timers, Clock app stopwatch, Alarm and timer notifications.

**History.** The man page says it first appeared in macOS 13. The timer buildup bug was described in November 2025 and was still present when the same author retested macOS 26.4.1 in April 2026.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0.05 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 326 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 71, among them private user data (5), protected system storage (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.MobileTimer.alarmserver`, `com.apple.MobileTimer.sessionserver`, `com.apple.MobileTimer.stopwatchserver`.

<details><summary>All 71 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit`
- `com.apple.private.healthkit.authorization_bypass`
- `com.apple.private.healthkit.feature-availability.read-write`
- `com.apple.private.healthkit.source.identities`
- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.ids.messaging`

**Other**

- `application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboard.launchapplications`
- `com.apple.healthlite.spi.sleepTracker`
- `com.apple.linkd.registry`
- `com.apple.locationd.activity`
- `com.apple.mobile.keybagd.lock_status`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.private.ClockAngel.client`
- `com.apple.private.activitykit.activityBreaksThroughFocus`
- `com.apple.private.activitykit.activityIsImportant`
- `com.apple.private.activitykit.allowOversizedPayloads`
- `com.apple.private.activitykit.assetProviderBundleIdentifier`
- `com.apple.private.activitykit.bypassAuthorizationUI`
- `com.apple.private.activitykit.canBypassActivityCountLimits`
- `com.apple.private.activitykit.ephemeralActivityRequester`
- `com.apple.private.activitykit.unboundedActivityRequester`
- `com.apple.private.activitykit.userPreconsentAsserter`
- `com.apple.private.alarmkit.alarmManager`
- `com.apple.private.alarmkit.authorizationManager`
- `com.apple.private.alarmkit.bundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents-bundle-absolute-paths`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.exception.allow-foreign-bundle-identifiers`
- `com.apple.private.appintents.live-entities.write`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-write`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.donotdisturb.mode.assertion.client-identifiers`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.customPushProcessIdentifier`
- `com.apple.private.sessionkit.permitMultipleProcessInputs`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.private.sleepd`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.attributes.bannerrequest`
- `com.apple.runningboard.launchprocess`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.telephonyutilities.callservicesd`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Preferences/com.apple.mobiletimerd.plist`: Stores timers, alarms and stopwatches. Old timer entries remain, showing when timers were run. ([source](https://eclecticlight.co/2025/11/14/how-the-clock-hoards-timers-until-it-breaks/))

## launchd jobs

- `com.apple.mobiletimerd` (agent): `/System/Library/LaunchAgents/com.apple.mobiletimerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Five months later and the Clock app still has an obvious bug](https://eclecticlight.co/2026/04/17/five-months-later-and-the-clock-app-still-has-an-obvious-bug/) (The Eclectic Light Company, 2026-04-17): Retests the bug on macOS 26.4.1, measures entry buildup, and discusses old entries returning.
2. [How the Clock hoards timers until it breaks](https://eclecticlight.co/2025/11/14/how-the-clock-hoards-timers-until-it-breaks/) (The Eclectic Light Company, 2025-11-14): Uses log extracts to trace an empty Timers view to the process being killed for memory use.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about mobiletimerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobiletimerd%3A%20&process=mobiletimerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobiletimerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
