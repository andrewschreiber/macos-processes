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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CrashReporterSupportHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CrashReporterSupportHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CrashReporterSupportHelper%3A%20&process=CrashReporterSupportHelper) |

## What it does

launchd runs it as a root system daemon, separate from ReportCrash, reached through the Mach service com.apple.CrashReporterSupportHelper. Its man page is dated March 6, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CrashReporterSupportHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CrashReporterSupportHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.CrashReporterSupportHelper`.

## launchd jobs

- `com.apple.CrashReporterSupportHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.CrashReporterSupportHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss CrashReporterSupportHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about CrashReporterSupportHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CrashReporterSupportHelper%3A%20&process=CrashReporterSupportHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CrashReporterSupportHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/crashreportersupporthelper.md)
