---
name: "XProtect"
summary: "Main program of the XProtect app (XProtect Remediator), which scans the Mac in the background and removes known malware."
summary_basis: reported
path: "/Library/Apple/System/Library/CoreServices/XProtect.app/Contents/MacOS/XProtect"
kind: daemon and agent
launchd_labels: ["com.apple.XProtect.agent.scan","com.apple.XProtect.agent.scan.startup","com.apple.XProtect.daemon.scan","com.apple.XProtect.daemon.scan.startup"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# XProtect

Main program of the XProtect app (XProtect Remediator), which scans the Mac in the background and removes known malware.

| | |
|---|---|
| Kind | daemon and agent |
| Runs as | the logged-in user, root |
| Starts | On demand, at login, at startup |
| Connected with | Built-in malware protection (XProtect), XProtect Remediator background scans, Automatic security updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about XProtect](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtect%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtect%3A%20&process=XProtect) |

## What it does

Separate scanning modules, most aimed at one malware family, run in paired sets as the user and as root. The XProtect check that runs when an app is first opened or has changed is different.

**History.** XProtect Remediator first appeared in macOS 12.3, was also brought to systems back to Catalina, and succeeded the Malware Removal Tool. macOS 27.0 shipped with version 159, an Arm-only build. Since version 163, released on September 18, 2026, users can no longer start a scan by opening the app. Version 171 followed in November 2026.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.XProtectFramework.XProtect"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/CoreServices/XProtect.app/Contents/MacOS/XProtect`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 4 times in the first hour |
| Memory, login screen | 1.9 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Scheduled malware scans and removal would probably not run. ([inferred](https://eclecticlight.co/2025/02/05/watch-your-background-scheduling-xprotect-remediator-scans/))

## Why it gets busy

- The daily scan set, marked as CPU and disk intensive, dispatched when the Mac is awake, lightly loaded and on mains power. ([reported](https://eclecticlight.co/2026/01/11/last-week-on-my-mac-does-your-laptop-mac-get-scanned-for-malware/))
- The weekly slow scan, which gives modules time to finish; a timer normally cuts daily sets short. ([reported](https://eclecticlight.co/2026/11/05/why-your-mac-may-not-scan-for-malware/))
- The slow Adload module, which has over 1,000 detection rules. ([reported](https://eclecticlight.co/2025/08/11/inside-xprotect-remediator-and-how-it-could-save-us-from-disaster/))
- Several external disks or a long series of Time Machine backups; few standard scans may complete, as seen with version 151. ([reported](https://eclecticlight.co/2025/03/11/xprotect-remediator-has-changed-its-behaviour/))

**Normal or not?** A burst of CPU and disk work about once a day on mains power fits the reported schedule. PluginCanceled with status\_code 30 means a timer stopped the scan, not that malware was detected.

## What you can do

- If scans never run on a laptop, leave it awake, on mains power and lightly loaded. Daily and weekly scans do not run on battery. **Risk:** No data risk; scans use CPU and disk, and the system still decides when they start. ([reported](https://eclecticlight.co/2026/01/11/last-week-on-my-mac-does-your-laptop-mac-get-scanned-for-malware/))
- If scans keep being canceled, eject unneeded Time Machine or external volumes; one author found this seemed to help with version 151. **Risk:** Backups to an ejected disk stop until you reconnect it. ([reported](https://eclecticlight.co/2025/03/11/xprotect-remediator-has-changed-its-behaviour/))

## What it can reach

- **Entitlements:** 4, among them protected system storage (2), security controls (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.xprotectdb`, `com.apple.rootless.signal-critical-processes`

**Security controls:** `com.apple.private.xprotect.pluginservice`

**Other:** `com.apple.private.security.signal-exempt`

</details>

## Files

- `/Library/Apple/System/Library/CoreServices/XProtect.app`: The app, on the Data volume, with its scanning modules; updated separately from macOS. ([source](https://eclecticlight.co/2026/09/28/silently-updated-security-data-files-in-golden-gate/))
- `/Library/Apple/System/Library/CoreServices/XProtect.app (bastion.sb and BastionMeta.plist inside)`: Bastion rules for the separate XProtect Behaviour Service. ([source](https://eclecticlight.co/2026/09/28/silently-updated-security-data-files-in-golden-gate/))
- `/var/protected/xprotect/XPdb`: XProtect Behaviour Service database, which records access to sensitive locations, such as browser data folders. ([source](https://eclecticlight.co/2026/09/28/silently-updated-security-data-files-in-golden-gate/))

## launchd jobs

- `com.apple.XProtect.agent.scan` (agent): `/Library/Apple/System/Library/LaunchAgents/com.apple.XProtect.agent.scan.plist`
- `com.apple.XProtect.agent.scan.startup` (agent): `/Library/Apple/System/Library/LaunchAgents/com.apple.XProtect.agent.scan.startup.plist`
- `com.apple.XProtect.daemon.scan` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.XProtect.daemon.scan.plist`
- `com.apple.XProtect.daemon.scan.startup` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.XProtect.daemon.scan.startup.plist`

## Security history

- [CVE-2024-40842](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access user-sensitive data. Apple names the component XProtect, not this process.
- [CVE-2024-40843](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to modify protected parts of the file system. Apple names the component XProtect, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Why your Mac may not scan for malware](https://eclecticlight.co/2026/11/05/why-your-mac-may-not-scan-for-malware/) (The Eclectic Light Company, 2026-11-05): Why scans are missed or cut short, with a log entry naming this process.
2. [Last Week on My Mac: Does your laptop Mac get scanned for malware?](https://eclecticlight.co/2026/01/11/last-week-on-my-mac-does-your-laptop-mac-get-scanned-for-malware/) (The Eclectic Light Company, 2026-01-11): The three scan schedules, scan timer and mains power rule on Tahoe.
3. [Watch your background: Scheduling XProtect Remediator scans](https://eclecticlight.co/2025/02/05/watch-your-background-scheduling-xprotect-remediator-scans/) (The Eclectic Light Company, 2025-02-05): How the system schedules and defers user and root scans.
4. [Checking malware scans is very different in XProCheck version 2.0](https://eclecticlight.co/2026/12/21/checking-malware-scans-is-very-different-in-xprocheck-version-2-0/) (The Eclectic Light Company, 2026-12-21): How to find past scan reports, even those no longer in the active log.
5. [What has happened with XProtect](https://eclecticlight.co/2026/09/16/what-has-happened-with-xprotect/) (The Eclectic Light Company, 2026-09-16): The different XProtect parts and what changed in macOS 27.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss XProtect

Seen it use too much CPU, or know what is missing here? [Open an issue about XProtect](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtect%3A%20&process=XProtect) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtect%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotect.md)
