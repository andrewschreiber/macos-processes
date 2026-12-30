---
name: "mmaintenanced"
summary: "Sets kernel and runtime parameters while the system runs, according to its man page."
summary_basis: documented
path: "/usr/libexec/mmaintenanced"
kind: daemon
launchd_labels: ["com.apple.memory-maintenance"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mmaintenanced

Sets kernel and runtime parameters while the system runs, according to its man page.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about mmaintenanced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mmaintenanced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mmaintenanced%3A%20&process=mmaintenanced) |

## What it does

The launchd job com.apple.memory-maintenance runs it as root, with entitlements for memory information, memory status, kernel experiment factors, Apple's Trial client, and querying and holding assertions with the model manager. The man page does not say which parameters it changes or when.

**History.** The macOS man page is dated March 29, 2021, but a log posted in February 2016 shows it starting a userspace reboot on iOS 9.0.2.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mmaintenanced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mmaintenanced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 12, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mmaintenanced`, `com.apple.mmaintenanced.server`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.iSCHardware`, `com.apple.rootless.volume.iSCPreboot`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.modelmanager.assertion`, `com.apple.modelmanager.query`, `com.apple.private.exclaves.stats-server`, `com.apple.private.memoryinfo`, `com.apple.private.memorystatus`, `com.apple.private.write-kr-experiment-factors`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.memory-maintenance` (daemon): `/System/Library/LaunchDaemons/com.apple.memory-maintenance.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [About iOS's Overnight Reboots](https://gist.github.com/coolstar/6c84a47a7a007de8bedeaf6d9eda4f6d) (gist.github.com, 2019-01-23): Traces overnight userspace reboots on jailbroken iOS 9 to 11 devices, not macOS, to this daemon.
2. [Predator iOS Spyware: Undocumented Anti-Analysis Techniques](https://www.jamf.com/blog/predator-spyware-anti-analysis-techniques-ios-error-codes-detection/) (jamf.com, 2026-01-14): For defenders: reports that Predator spyware kills this daemon to hinder memory forensics, on iOS, not macOS.
3. [mmaintenanced "OOM"](https://pastebin.com/FetvitZ4) (pastebin.com, 2016-02-03): Raw iOS 9.0.2 log of the daemon recording a high water mark activity and starting a userspace reboot.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mmaintenanced

Seen it use too much CPU, or know what is missing here? [Open an issue about mmaintenanced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mmaintenanced%3A%20&process=mmaintenanced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mmaintenanced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mmaintenanced.md)
