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

macOS 15, 26, 27 · Macs and VMs · daemon, runs as \_reportsystemmemory

[Web page with charts](https://usesour.com/docs/macos/reportsystemmemory)

## Why it gets busy

- The Mac runs short of memory and the system ends processes. One developer saw it log 73 killed for vm-compressor-space-shortage. ([github.com](https://github.com/sufyant/multi-tenant-saas-starter/pull/54), reported)

## What you can do

- Open the newest JetsamEvent report and read largestProcess, which Apple's page for its mobile systems says names the process using the most memory pages. **Risk:** The largest process is not always the one ended, and Mac reports may differ from Apple's page. ([developer.apple.com](https://developer.apple.com/documentation/xcode/identifying-high-memory-use-with-jetsam-event-reports), documented)

## Is ReportSystemMemory a virus?

The genuine ReportSystemMemory is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReportSystemMemory"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ReportSystemMemory`.

## Can I disable ReportSystemMemory?

- New jetsam event reports would probably not be written, leaving less evidence of why a process was ended. (inferred)

## What does ReportSystemMemory do?

It is a launchd daemon that runs under its own account, \_reportsystemmemory. Its entitlements cover memory status data and writing diagnostic logs.

**Starts.** On demand.

**Connected with.** JetsamEvent reports.

**History.** In macOS Mojave, the osanalyticshelper man page said that tool wrote the JetsamEvent reports. The ReportSystemMemory man page is dated June 10, 2024; the release that added it is not known.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ReportSystemMemory`.

<details><summary>All 6 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.kernel.get-kext-info`

**Other**

- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.private.CoreAnalytics.Preferences.read`
- `com.apple.private.memorystatus`
- `com.apple.private.osanalytics.write-logs.allow`
- `com.apple.private.rtcreportingd`

</details>

## Files

- `/Library/Logs/DiagnosticReports/Retired/`: A user on macOS 26.3.1 found JetsamEvent-(date)-(time).ips here. ([source](https://github.com/jundot/omlx/issues/702))

## launchd jobs

- `com.apple.ReportSystemMemory` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.ReportSystemMemory.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Identifying high-memory use with jetsam event reports](https://developer.apple.com/documentation/xcode/identifying-high-memory-use-with-jetsam-event-reports) (Apple Developer Documentation): Explains the fields of a report and the reasons a process can be ended. Written for Apple's mobile systems.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ReportSystemMemory](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportSystemMemory%3A%20&process=ReportSystemMemory) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportSystemMemory%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
