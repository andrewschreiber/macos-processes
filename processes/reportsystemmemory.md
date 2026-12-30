---
name: "ReportSystemMemory"
summary: "Writes jetsam event reports, diagnostic files that record system-wide memory use when processes are ended to free memory."
summary_basis: documented
path: "/System/Library/CoreServices/ReportSystemMemory"
kind: daemon
launchd_labels: ["com.apple.ReportSystemMemory"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ReportSystemMemory

Writes jetsam event reports, diagnostic files that record system-wide memory use when processes are ended to free memory.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_reportsystemmemory |
| Starts | On demand |
| Connected with | JetsamEvent reports |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about ReportSystemMemory](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportSystemMemory%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportSystemMemory%3A%20&process=ReportSystemMemory) |

## What it does

It is a launchd daemon that runs under its own account, \_reportsystemmemory. Its entitlements cover memory status data and writing diagnostic logs.

**History.** In macOS Mojave, the osanalyticshelper man page said that tool wrote the JetsamEvent reports. The ReportSystemMemory man page is dated June 10, 2024; the release that added it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReportSystemMemory"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ReportSystemMemory`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New jetsam event reports would probably not be written, leaving less evidence of why a process was ended. (inferred)

## Why it gets busy

- The Mac runs short of memory and the system ends processes. One developer saw it log 73 killed for vm-compressor-space-shortage. ([reported](https://github.com/sufyant/multi-tenant-saas-starter/pull/54))

## What you can do

- Open the newest JetsamEvent report and read largestProcess, which Apple's page for its mobile systems says names the process using the most memory pages. **Risk:** The largest process is not always the one ended, and Mac reports may differ from Apple's page. ([documented](https://developer.apple.com/documentation/xcode/identifying-high-memory-use-with-jetsam-event-reports))

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ReportSystemMemory`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`

**Other:** `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.CoreAnalytics.Preferences.read`, `com.apple.private.memorystatus`, `com.apple.private.osanalytics.write-logs.allow`, `com.apple.private.rtcreportingd`

</details>

## Files

- `/Library/Logs/DiagnosticReports/Retired/`: A user on macOS 26.3.1 found JetsamEvent-(date)-(time).ips here. ([source](https://github.com/jundot/omlx/issues/702))

## launchd jobs

- `com.apple.ReportSystemMemory` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.ReportSystemMemory.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Identifying high-memory use with jetsam event reports](https://developer.apple.com/documentation/xcode/identifying-high-memory-use-with-jetsam-event-reports) (Apple Developer Documentation): Explains the fields of a report and the reasons a process can be ended. Written for Apple's mobile systems.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss ReportSystemMemory

Seen it use too much CPU, or know what is missing here? [Open an issue about ReportSystemMemory](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportSystemMemory%3A%20&process=ReportSystemMemory) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportSystemMemory%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/reportsystemmemory.md)
