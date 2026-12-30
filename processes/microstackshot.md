---
name: "microstackshot"
summary: "Combines microstackshots, small samples of running code, into daily call graph reports saved with the Mac's diagnostic reports."
summary_basis: documented
path: "/usr/libexec/microstackshot"
kind: daemon
launchd_labels: ["com.apple.systemstats.microstackshot_periodic"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# microstackshot

Combines microstackshots, small samples of running code, into daily call graph reports saved with the Mac's diagnostic reports.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/microstackshot)

## Why it gets busy

- The daily run, when it aggregates call graphs and saves the report. (inferred)

## Is microstackshot a virus?

The genuine microstackshot is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemstats.microstackshot"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/microstackshot`.

## Can I disable microstackshot?

- The daily call graph reports would probably not be saved. (inferred)

## What does microstackshot do?

The launchd job com.apple.systemstats.microstackshot\_periodic starts it as root; Apple's man page says it works only inside a launchd job and should not be run from the command line. The reports may be sent to Apple if the device is opted into data collection, and a private spindump entitlement means it probably uses spindump to build them.

**Starts.** On demand.

**Connected with.** Diagnostic reports, Sharing analytics data with Apple.

**History.** The man page is dated March 30, 2017. The launchd job was listed in macOS Catalina 10.15.7 in 2020 and present in macOS 14.4 in 2024.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.spindump.cli`

</details>

## launchd jobs

- `com.apple.systemstats.microstackshot_periodic` (daemon): `/System/Library/LaunchDaemons/com.apple.systemstats.microstackshot_periodic.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about microstackshot](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=microstackshot%3A%20&process=microstackshot) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22microstackshot%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
