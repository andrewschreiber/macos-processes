---
name: "ASPCarryLog"
summary: "Collects patterns of read and write commands sent to built-in flash storage (NAND) on selected Macs that share analytics with Apple."
summary_basis: documented
path: "/usr/libexec/ASPCarryLog"
kind: daemon
launchd_labels: ["com.apple.nand.aspcarry"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ASPCarryLog

Collects patterns of read and write commands sent to built-in flash storage (NAND) on selected Macs that share analytics with Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Share Mac Analytics, Built-in SSD storage |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ASPCarryLog](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ASPCarryLog%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ASPCarryLog%3A%20&process=ASPCarryLog) |

## What it does

Apple's man page says it analyzes command activity, not the data itself, to improve how Apple products use NAND. launchd runs it as root under the job com.apple.nand.aspcarry, and the man page says users should not launch it manually.

**History.** The man page, dated September 4, 2020, says it first appeared in macOS 11.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ASPCarryLog"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ASPCarryLog`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably only Apple's collection of storage command statistics; the man page describes no user-facing function. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. No source confirms that the process itself stops when this is off.

## What you can do

- Turn off Share Mac Analytics in System Settings \> Privacy & Security \> Analytics & Improvements. This probably covers the sharing this collection depends on. The process may still appear. **Risk:** Apple stops automatically receiving this Mac's analytics, including crash and usage details, probably not only storage data. ([inferred](https://support.apple.com/guide/mac-help/mh27990))

## What it can reach

- **Entitlements:** 17, among them security controls (1), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.amfi.version-restriction`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Other:** `allow-softwareupdated`, `com.apple.AppleNVMeEAN.allow`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.diagnosticpipeline.request`, `com.apple.diagnosticpipeline.tasking.com.apple.coreos.nand`, `com.apple.nvmetunnel.allow`, `com.apple.private.CacheDelete`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.storage-data`, `com.apple.symptom_diagnostics.report`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.nand.aspcarry.plist`: The launchd job file that defines the daemon, not collected data. ([source](https://developer.apple.com/forums/thread/703782))

## Management profile keys

- `com.apple.applicationaccess: allowDiagnosticSubmission`: When false, stops the Mac from automatically submitting diagnostic reports to Apple. Apple's documentation does not name ASPCarryLog, so its effect on the process is not confirmed. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.nand.aspcarry` (daemon): `/System/Library/LaunchDaemons/com.apple.nand.aspcarry.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.nand](https://developer.apple.com/forums/thread/703782) (Apple Developer Forums, 2022-04): A 2023 reply shows launchctl output and a power assertion log line from an M1 Mac. Nobody explains the process.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss ASPCarryLog

Seen it use too much CPU, or know what is missing here? [Open an issue about ASPCarryLog](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ASPCarryLog%3A%20&process=ASPCarryLog) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ASPCarryLog%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aspcarrylog.md)
