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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mmaintenanced)

## Is mmaintenanced a virus?

The genuine mmaintenanced is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mmaintenanced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mmaintenanced`.

## What does mmaintenanced do?

The launchd job com.apple.memory-maintenance runs it as root, with entitlements for memory information, memory status, kernel experiment factors, Apple's Trial client, and querying and holding assertions with the model manager. The man page does not say which parameters it changes or when.

**Starts.** On demand.

**History.** The macOS man page is dated March 29, 2021, but a log posted in February 2016 shows it starting a userspace reboot on iOS 9.0.2.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 12, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mmaintenanced`, `com.apple.mmaintenanced.server`.

<details><summary>All 12 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.volume.iSCHardware`
- `com.apple.rootless.volume.iSCPreboot`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.modelmanager.assertion`
- `com.apple.modelmanager.query`
- `com.apple.private.exclaves.stats-server`
- `com.apple.private.memoryinfo`
- `com.apple.private.memorystatus`
- `com.apple.private.write-kr-experiment-factors`
- `com.apple.proactive.eventtracker`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.memory-maintenance` (daemon): `/System/Library/LaunchDaemons/com.apple.memory-maintenance.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [About iOS's Overnight Reboots](https://gist.github.com/coolstar/6c84a47a7a007de8bedeaf6d9eda4f6d) (gist.github.com, 2019-01-23): Traces overnight userspace reboots on jailbroken iOS 9 to 11 devices, not macOS, to this daemon.
2. [Predator iOS Spyware: Undocumented Anti-Analysis Techniques](https://www.jamf.com/blog/predator-spyware-anti-analysis-techniques-ios-error-codes-detection/) (jamf.com, 2026-01-14): For defenders: reports that Predator spyware kills this daemon to hinder memory forensics, on iOS, not macOS.
3. [mmaintenanced "OOM"](https://pastebin.com/FetvitZ4) (pastebin.com, 2016-02-03): Raw iOS 9.0.2 log of the daemon recording a high water mark activity and starting a userspace reboot.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mmaintenanced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mmaintenanced%3A%20&process=mmaintenanced) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mmaintenanced%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
