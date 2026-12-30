---
name: "MRT"
summary: "Apple's Malware Removal Tool finds and removes known malware. Last updated in April 2022, it has been replaced by XProtect Remediator."
summary_basis: reported
path: "/Library/Apple/System/Library/CoreServices/MRT.app/Contents/MacOS/MRT"
kind: daemon and agent
launchd_labels: ["com.apple.MRTa","com.apple.MRTd"]
macos_versions: ["27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MRT

Apple's Malware Removal Tool finds and removes known malware. Last updated in April 2022, it has been replaced by XProtect Remediator.

macOS 27 · Not seen running yet · daemon and agent, runs as the logged-in user or root

[Web page with charts](https://usesour.com/docs/macos/mrt)

## Why is MRT using so much CPU?

- Scan shortly after startup, first as a daemon, then as an agent, observed on macOS versions up to Monterey. ([eclecticlight.co](https://eclecticlight.co/2022/08/15/mrt-and-xprotect-remediator-an-update/), reported)
- Scan right after an MRT update, normally in both modes, according to a 2020 article. ([eclecticlight.co](https://eclecticlight.co/2020/10/23/mrt-what-do-we-know-about-it/), reported)
- Users of older macOS versions, including Mojave, reported long periods of high CPU use, with no confirmed cause. (reported)

**Normal or not?** On older macOS versions, both scans finished within the first couple of minutes after startup. In one test on a macOS 12.5 virtual machine, the daemon scan took 3.8 seconds and the agent scan 7.0.

## Is MRT a virus?

The genuine MRT is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MRT"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/CoreServices/MRT.app/Contents/MacOS/MRT`.

## Can I disable MRT?

- MRT's own check for older malware would probably not happen. XProtect Remediator, a separate tool, now does this job. ([eclecticlight.co](https://eclecticlight.co/2026/11/05/why-your-mac-may-not-scan-for-malware/), inferred)

## What does MRT do?

Launchd runs com.apple.MRTd as root and com.apple.MRTa as the logged-in user, both set to start at load, but Howard Oakley wrote in November 2026 that MRT no longer appears to run automatically. MRT.app is a bundle around a command-line program, and macOS 27 still installs it.

**Starts.** At login, at startup, restarted under conditions.

**Connected with.** Built-in malware protection, XProtect Remediator (successor).

**History.** MRT 1.45 (July 10, 2019) removed the hidden web server Zoom had installed on Macs. XProtect Remediator arrived with macOS 12.3 in March 2022, and MRT's last known version is 1.93 of April 29, 2022.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not known for 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.mrt`

</details>

## Files

- `/Library/Apple/System/Library/CoreServices/MRT.app`: The bundle that holds the program. It cannot be opened as a normal app in the Finder, according to a 2020 article. ([source](https://eclecticlight.co/2020/10/23/mrt-what-do-we-know-about-it/))

## launchd jobs

- `com.apple.MRTa` (agent): `/Library/Apple/System/Library/LaunchAgents/com.apple.MRTa.plist`
- `com.apple.MRTd` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.MRTd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Why your Mac may not scan for malware](https://eclecticlight.co/2026/11/05/why-your-mac-may-not-scan-for-malware/) (The Eclectic Light Company, 2026-11-05): MRT's current status and how its successor's scanning differs.
2. [MRT and XProtect Remediator: an update](https://eclecticlight.co/2022/08/15/mrt-and-xprotect-remediator-an-update/) (The Eclectic Light Company, 2022-08-15): Times MRT's startup scans from the log and compares them with XProtect Remediator's schedule.
3. [MRT: what do we know about it?](https://eclecticlight.co/2020/10/23/mrt-what-do-we-know-about-it/) (The Eclectic Light Company, 2020-10-23): The most detailed look at MRT's two modes, launchd jobs, and log entries.
4. [What has happened with XProtect](https://eclecticlight.co/2026/09/16/what-has-happened-with-xprotect/) (The Eclectic Light Company, 2026-09-16): Covers XProtect changes in macOS 27 and notes that the 2022 MRT is still installed.
5. [Apple has pushed an update to MRT to remove Zoom's hidden web server](https://eclecticlight.co/2019/07/10/apple-has-pushed-an-update-to-mrt-to-remove-zooms-hidden-web-server/) (The Eclectic Light Company, 2019-07-10): First known use of MRT against a vulnerable product instead of malware.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about MRT](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MRT%3A%20&process=MRT) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MRT%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
