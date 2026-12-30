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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Mac Analytics, Analytics & Improvements settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about analyticsagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22analyticsagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=analyticsagent%3A%20&process=analyticsagent) |

## What it does

Part of Apple's CoreAnalytics framework, it is a launchd agent that takes no arguments and, per its man page, should not be launched manually by users. Its entitlements allow, but do not prove, access to location, Apple account information, Bluetooth and read-only Biome data.

**History.** First appeared in macOS 15.1 and iOS 18.1, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.analyticsagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAnalytics.framework/Support/analyticsagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 16 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Session diagnostics and usage data would probably not reach analyticsd. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. Turning it off stops sharing with Apple, but Apple does not say it stops this process, and Console can still show analytics data.

## What it can reach

- **Entitlements:** 17, among them private user data (1). They show what it may do, not what it does.
- **Network:** The man page describes only a local handoff to analyticsd; the sources checked document no direct internet connection.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.security.personal-information.location`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.bluetooth.system`, `com.apple.duet.activityscheduler.allow`, `com.apple.generativeexperiences.availabilityService`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.spectator`, `com.apple.locationd.status`, `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.CoreAnalytics.Preferences.write`, `com.apple.private.applemediaservices`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.sync`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.osanalytics.defaults.allow`

</details>

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: When false, stops automatic submission of diagnostic reports to Apple (macOS 10.13 and later). Apple does not say it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.analyticsagent` (agent): `/System/Library/LaunchAgents/com.apple.analyticsagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss analyticsagent

Seen it use too much CPU, or know what is missing here? [Open an issue about analyticsagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=analyticsagent%3A%20&process=analyticsagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22analyticsagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/analyticsagent.md)
