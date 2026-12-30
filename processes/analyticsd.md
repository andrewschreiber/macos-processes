---
name: "analyticsd"
summary: "Collects Mac diagnostics and usage data for users who have opted in to sharing analytics with Apple."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreAnalytics.framework/Support/analyticsd"
kind: daemon
launchd_labels: ["com.apple.analyticsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# analyticsd

Collects Mac diagnostics and usage data for users who have opted in to sharing analytics with Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_analyticsd |
| Starts | On demand |
| Connected with | Share Mac Analytics, Analytics & Improvements in Privacy & Security settings, Analytics reports in /Library/Logs/DiagnosticReports |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about analyticsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22analyticsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=analyticsd%3A%20&process=analyticsd) |

## What it does

The daemon of Apple's private CoreAnalytics framework, it runs as \_analyticsd and, per CrowdStrike's 2018 research on macOS 10.13, writes records staged by system components to a report file about once a day. Apple's man page says it has no configuration options and that users should not run it manually.

**History.** CrowdStrike says CoreAnalytics arrived in macOS 10.13 High Sierra, but the analyticsd man page is dated 22/04/14.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.analyticsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAnalytics.framework/Support/analyticsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.4 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 1.22 s in the first hour after startup |
| Wakeups, idle desktop | 15 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.9 to 3.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.analyticsd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it was still loaded after a restart. [Tested with 80 others](../METHOD.md).

- New analytics reports, and the program execution history forensic tools read from them, would probably stop. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This stops sharing with Apple, but a High Sierra-era user report says the daemon keeps running.

## Why it gets busy

- Writing the report when a diagnostic period closes, which on macOS 10.13 was the first sleep or shutdown after 00:00 UTC. ([reported](https://www.crowdstrike.com/en-us/blog/i-know-what-you-did-last-month-a-new-artifact-of-execution-on-macos-10-13/))
- High CPU use with no known cause, reported by users on the macOS 10.13 beta in 2017 and by one more in February 2025. ([reported](https://developer.apple.com/forums/thread/82409))

## What it can reach

- **Entitlements:** 31, among them protected system storage (1), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.analyticsd`, `com.apple.analyticsd.agent`, `com.apple.analyticsd.messagetracer`.
- **Network:** Its entitlements allow outgoing connections, but no source found names the servers. Apple says shared analytics are sent to Apple over the internet and held until the Mac is online.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.CoreAnalytics`

**Kernel and hardware:** `com.apple.aop.hid-driver.user-client`, `com.apple.iokit.CoreAnalytics.user`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CommCenter.StormBreaker`, `com.apple.CommCenter.fine-grained`, `com.apple.coreduetd.allow`, `com.apple.duet.activityscheduler.allow`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.spectator`, `com.apple.locationd.status`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.analyticsqueryvalue`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.corewifi`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.osanalytics.write-logs.allow`, `com.apple.private.rtcreportingd`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.trial.client`, `com.apple.trial.status.deployment-environment.allow`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/Library/Logs/DiagnosticReports/Analytics_*.core_analytics`: Finished JSON reports, including program execution history, as described on macOS 10.13. ([source](https://www.crowdstrike.com/en-us/blog/i-know-what-you-did-last-month-a-new-artifact-of-execution-on-macos-10-13/))
- `/private/var/db/analyticsd/aggregates/`: Staging files for the current period's report. Reading them requires root. ([source](https://docs-macfor-io.pages.dev/plugins/system-coreanalytics/))
- `/private/var/db/analyticsd/Library/Preferences/`: The daemon's preferences, which on macOS 10.13 recorded the last and next submission times. ([source](https://www.crowdstrike.com/en-us/blog/i-know-what-you-did-last-month-a-new-artifact-of-execution-on-macos-10-13/))

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the device does not automatically submit diagnostic reports to Apple. Available since macOS 10.13. The text does not say analyticsd stops running. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.analyticsd` (daemon), session: System (behind a feature flag): `/System/Library/LaunchDaemons/com.apple.analyticsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [I Know What You Did Last Month: A New Artifact of Execution on macOS 10.13](https://www.crowdstrike.com/en-us/blog/i-know-what-you-did-last-month-a-new-artifact-of-execution-on-macos-10-13/) (CrowdStrike, 2018-07-24): Details the report format, timestamps and staging files for forensic use.

## Not known yet

- How to tell normal work from a problem
- Fixes specific to this process

## Discuss analyticsd

Seen it use too much CPU, or know what is missing here? [Open an issue about analyticsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=analyticsd%3A%20&process=analyticsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22analyticsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/analyticsd.md)
