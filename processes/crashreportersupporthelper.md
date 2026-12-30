---
name: "CrashReporterSupportHelper"
summary: "XPC service that provides functions, which Apple does not specify, to the CrashReporterSupport framework."
summary_basis: documented
path: "/System/Library/CoreServices/CrashReporterSupportHelper"
kind: daemon
launchd_labels: ["com.apple.CrashReporterSupportHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CrashReporterSupportHelper

XPC service that provides functions, which Apple does not specify, to the CrashReporterSupport framework.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/crashreportersupporthelper)

## Is CrashReporterSupportHelper a virus?

The genuine CrashReporterSupportHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CrashReporterSupportHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CrashReporterSupportHelper`.

## What does CrashReporterSupportHelper do?

launchd runs it as a root system daemon, separate from ReportCrash, reached through the Mach service com.apple.CrashReporterSupportHelper. Its man page is dated March 6, 2017.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.CrashReporterSupportHelper`.

## launchd jobs

- `com.apple.CrashReporterSupportHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.CrashReporterSupportHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CrashReporterSupportHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CrashReporterSupportHelper%3A%20&process=CrashReporterSupportHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CrashReporterSupportHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
