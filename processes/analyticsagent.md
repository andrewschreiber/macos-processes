---
name: "analyticsagent"
summary: "Collects diagnostics and usage data from the logged-in user's session and passes it to analyticsd, the system analytics daemon."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreAnalytics.framework/Support/analyticsagent"
kind: agent
launchd_labels: ["com.apple.analyticsagent"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# analyticsagent

Collects diagnostics and usage data from the logged-in user's session and passes it to analyticsd, the system analytics daemon.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/analyticsagent)

## Is analyticsagent a virus?

The genuine analyticsagent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.analyticsagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAnalytics.framework/Support/analyticsagent`.

## Can I disable analyticsagent?

- Session diagnostics and usage data would probably not reach analyticsd. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. Turning it off stops sharing with Apple, but Apple does not say it stops this process, and Console can still show analytics data.

## What does analyticsagent do?

Part of Apple's CoreAnalytics framework, it is a launchd agent that takes no arguments and, per its man page, should not be launched manually by users. Its entitlements allow, but do not prove, access to location, Apple account information, Bluetooth and read-only Biome data.

**Starts.** On demand.

**Connected with.** Mac Analytics, Analytics & Improvements settings.

**History.** First appeared in macOS 15.1 and iOS 18.1, per its man page.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 16 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17, among them private user data (1). They show what it may do, not what it does.
- **Network:** The man page describes only a local handoff to analyticsd; the sources checked document no direct internet connection.

<details><summary>All 17 entitlements</summary>

**Private user data**

- `com.apple.security.personal-information.location`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.bluetooth.system`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.spectator`
- `com.apple.locationd.status`
- `com.apple.private.CoreAnalytics.ManagementCommands.allow`
- `com.apple.private.CoreAnalytics.Preferences.write`
- `com.apple.private.applemediaservices`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.sync`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.osanalytics.defaults.allow`

</details>

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: When false, stops automatic submission of diagnostic reports to Apple (macOS 10.13 and later). Apple does not say it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.analyticsagent` (agent): `/System/Library/LaunchAgents/com.apple.analyticsagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about analyticsagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=analyticsagent%3A%20&process=analyticsagent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22analyticsagent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
