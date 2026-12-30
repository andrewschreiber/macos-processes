---
name: "XProtectPluginService"
summary: "Runs XProtect Remediator's periodic scans, which look for known malware and remove it, starting the scanner modules one after another."
summary_basis: reported
path: "/Library/Apple/System/Library/CoreServices/XProtect.app/Contents/XPCServices/XProtectPluginService.xpc/Contents/MacOS/XProtectPluginService"
kind: daemon
launchd_labels: ["com.apple.XprotectFramework.PluginService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# XProtectPluginService

Runs XProtect Remediator's periodic scans, which look for known malware and remove it, starting the scanner modules one after another.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | XProtect, XProtect Remediator malware scans |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about XProtectPluginService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectPluginService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectPluginService%3A%20&process=XProtectPluginService) |

## What it does

It is an XPC service inside XProtect.app. The macOS background scheduler (DAS-CTS) decides when a scan is due, and this service then works through the separate scanner modules. Two copies are responsible for the periodic scans, so seeing more than one is expected. It checks code signatures between itself and the modules.

**History.** XProtect Remediator arrived with macOS 12.3 in March 2022 and replaced Apple's older Malware Removal Tool (MRT) in summer 2022. Version 151, in March 2025, changed scan behavior, and a timer now cuts long scans short.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.XprotectFramework.PluginService"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/CoreServices/XProtect.app/Contents/XPCServices/XProtectPluginService.xpc/Contents/MacOS/XProtectPluginService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.78 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 4 times in the first hour |
| Memory, login screen | 2.2 to 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Periodic XProtect Remediator scans would not run, so they could miss known malware already on the Mac. ([inferred](https://eclecticlight.co/2023/08/12/why-macos-anti-malware-scans-can-behave-oddly/))

## Why it gets busy

- A scheduled scan is running, reportedly every 6 hours for fast, 24 hours for standard and 7 days for slow scans. ([reported](https://eclecticlight.co/2025/02/05/watch-your-background-scheduling-xprotect-remediator-scans/))
- The Mac is awake but doing little beyond background tasks, when scans are most likely. ([reported](https://eclecticlight.co/2022/08/30/macos-now-scans-for-malware-whenever-it-gets-a-chance/))
- Modules are using large sets of Yara detection rules. In January 2025 a full set of scans reportedly took over half an hour on some Macs. ([reported](https://eclecticlight.co/2025/01/03/why-xprotect-remediator-scans-now-take-longer/))

**Normal or not?** Bursts of activity while the Mac is idle and on mains power fit a scheduled scan. In the log, BadPluginServiceSignature with status\_code 31 is normal just after an XProtect Remediator update, and PluginCanceled with status\_code 30 means a timer cut the scan short.

## What you can do

- If the log shows BadPluginServiceSignature status\_code 31 after an XProtect Remediator update, take no action. The old service was still running with new modules. macOS restarts it and the next scans run normally. **Risk:** Failed scans give no result until the next set runs. ([reported](https://eclecticlight.co/2023/08/12/why-macos-anti-malware-scans-can-behave-oddly/))
- If no scans appear in the last 24 hours on a notebook, connect it to mains power. Standard and slow scans do not run on battery. **Risk:** None stated in source. ([reported](https://eclecticlight.co/2025/02/05/watch-your-background-scheduling-xprotect-remediator-scans/))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.XprotectFramework.PluginService`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.xprotectdb`

**Security controls:** `com.apple.private.xprotect.trustedpluginservice`

**Other:** `com.apple.private.security.signal-exempt`

</details>

## launchd jobs

- `com.apple.XprotectFramework.PluginService` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.XprotectFramework.PluginService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Why macOS anti-malware scans can behave oddly](https://eclecticlight.co/2023/08/12/why-macos-anti-malware-scans-can-behave-oddly/) (The Eclectic Light Company, 2023-08-12): Uses the log to show why scans fail after an update and how the service recovers.
2. [How a security update threw errors in XProtect Remediator](https://eclecticlight.co/2023/02/06/how-a-security-update-threw-errors-in-xprotect-remediator/) (The Eclectic Light Company, 2023-02-06): Explains the signature mismatch between the old running service and new modules.
3. [XProtect Remediator has changed its behaviour](https://eclecticlight.co/2025/03/11/xprotect-remediator-has-changed-its-behaviour/) (The Eclectic Light Company, 2025-03-11): Shows why version 151 scans can end early with status\_code 30 and differ between Macs.
4. [Watch your background: Scheduling XProtect Remediator scans](https://eclecticlight.co/2025/02/05/watch-your-background-scheduling-xprotect-remediator-scans/) (The Eclectic Light Company, 2025-02-05): Details the schedule and what defers a scan, such as battery power, heat or heavy tasks.
5. [macOS now scans for malware whenever it gets a chance](https://eclecticlight.co/2022/08/30/macos-now-scans-for-malware-whenever-it-gets-a-chance/) (The Eclectic Light Company, 2022-08-30): Early account of how often individual modules ran and for how long.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss XProtectPluginService

Seen it use too much CPU, or know what is missing here? [Open an issue about XProtectPluginService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectPluginService%3A%20&process=XProtectPluginService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectPluginService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotectpluginservice.md)
