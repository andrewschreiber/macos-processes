---
name: "runningboardd"
summary: "Launches, monitors and, for some apps, limits processes, using \"assertions\", which are requests to keep a process in a given state."
summary_basis: documented
path: "/usr/libexec/runningboardd"
kind: daemon
launchd_labels: ["com.apple.runningboardd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# runningboardd

Launches, monitors and, for some apps, limits processes, using "assertions", which are requests to keep a process in a given state.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Opening and quitting apps, iPhone and iPad apps on a Mac, Mac Catalyst apps, Widgets |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about runningboardd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22runningboardd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=runningboardd%3A%20&process=runningboardd) |

## What it does

The root daemon of the RunningBoard subsystem mainly supervises ordinary Mac apps until they exit, but can deny GPU access for Catalyst and iPad apps and sets memory limits for iPad apps, Eclectic Light found. It also sets the Jetsam priority of some background services, which decides what macOS quits first when memory is short.

**History.** It appeared in macOS 10.15 Catalina and iOS 13, replacing the older assertiond service, according to Eclectic Light. Before Catalina, LaunchServices coordinated much of the app launch work.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.runningboardd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/runningboardd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.4 MB |
| CPU time, idle desktop | 0.85 s in 30 minutes, 7.01 s in the first hour after startup |
| Wakeups, idle desktop | 324 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.2 to 3.4 MB (4 runs) |
| CPU time, minimal VM image | 0.34 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- App launches would probably fail or stall, because LaunchServices hands them to RunningBoard. ([inferred](https://eclecticlight.co/2025/07/10/what-does-runningboard-do-1-app-launching/))
- Processes would probably no longer be kept in the state their assertions request. (inferred)

## Why it gets busy

- PerfPowerServices asks it about nearly every running service. One observed burst lasted several seconds and wrote over 10,000 log entries. The reason is unknown. ([reported](https://eclecticlight.co/2025/07/15/what-does-runningboard-do-2-managed-apps/))
- An app launches, so it creates assertions, writes a job description and starts monitoring. ([reported](https://eclecticlight.co/2025/07/10/what-does-runningboard-do-1-app-launching/))
- Widget extensions and other XPC services start, update and are suspended again. ([reported](https://eclecticlight.co/2025/07/21/what-does-runningboard-do-3-xpc-services-chronod-and-widget-timelines/))

**Normal or not?** Many log entries are normal, even during a successful app launch. Eclectic Light says high CPU use, sometimes seen with PerfPowerServices, should settle by itself. Being named in a crash report does not by itself mean it caused the crash.

## What you can do

- In Activity Monitor, check whether PerfPowerServices is also busy. If so, give both time to settle. **Risk:** None, only observes. ([reported](https://eclecticlight.co/2025/07/15/what-does-runningboard-do-2-managed-apps/))
- If the load continues, check the log entries of the subsystem com.apple.runningboard for one app or service that keeps appearing. It may be the real cause. **Risk:** None, but the output is long and can contain app names. ([inferred](https://eclecticlight.co/2025/08/07/what-does-runningboard-do-5-log-insights/))

## What it can reach

- **Entitlements:** 46, among them protected system storage (4), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.runningboard`, `com.apple.runningboard.resource_notify`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Safari`, `com.apple.private.security.storage.driverkitd`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.datavault.metadata`

**Kernel and hardware:** `com.apple.private.iokit.assertion-suspendresume`, `com.apple.private.kernel.override-cpumon`, `com.apple.private.kernel.setpriority-darwin-role`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.agx.gpurole`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.coalition-policy`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.jetsam.modify-priority`, `com.apple.private.memorystatus`, `com.apple.private.osanalytics.write-logs.allow`, `com.apple.private.pluginkit.manager`, `com.apple.private.process.suspend-resume.any`, `com.apple.private.runningboard.reconnect`, `com.apple.private.runningboard.wake-for-process-state-update`, `com.apple.private.security.datavault.controller`, `com.apple.private.set-carplay-mode`, `com.apple.private.set-gpu-role`, `com.apple.private.spawn-driver`, `com.apple.private.task_policy`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.private.vfs.rdadvisev-noage`, `com.apple.private.xpc.allowed-launch-types`, `com.apple.private.xpc.conclave.submit`, `com.apple.private.xpc.domain-extension.proxy`, `com.apple.private.xpc.launchd.allow-posixspawn-telemetry`, `com.apple.private.xpc.launchd.allow-set-bundle-path`, `com.apple.private.xpc.launchd.app-server`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.private.xpc.persona-manager`, `com.apple.runningboard.primitiveattribute`, `com.apple.runningboard.targetidentities`, `com.apple.security.enterprise-volume-access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.spd.anypidmonitoring`, `com.apple.tailspin.dump-output`, `com.apple.usermanagerd.persona.fetch`, `com.apple.usermanagerd.persona.fetchbundle`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.runningboardd` (daemon): `/System/Library/LaunchDaemons/com.apple.runningboardd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What does RunningBoard do? 2 Managed apps](https://eclecticlight.co/2025/07/15/what-does-runningboard-do-2-managed-apps/) (The Eclectic Light Company, 2025-07-15): Log evidence for Catalyst and iPad app limits, and the high CPU reports.
2. [What does RunningBoard do? 5 Log insights](https://eclecticlight.co/2025/08/07/what-does-runningboard-do-5-log-insights/) (The Eclectic Light Company, 2025-08-07): Log search terms for app launches and extension runs, useful for investigators.
3. [What does RunningBoard do? 4 Assertions](https://eclecticlight.co/2025/07/31/what-does-runningboard-do-4-assertions/) (The Eclectic Light Company, 2025-07-31): How to read assertion IDs and their effect on memory priority.
4. [What does RunningBoard do? 1 App launching](https://eclecticlight.co/2025/07/10/what-does-runningboard-do-1-app-launching/) (The Eclectic Light Company, 2025-07-10): Follows an app launch through the log and explains alarming but normal entries.
5. [Whodunnit? The housekeeper that killed an app](https://eclecticlight.co/2022/06/22/whodunnit-the-housekeeper-that-killed-an-app/) (The Eclectic Light Company, 2022-06-22): Case study of a force-quit app whose crash report named RunningBoard.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss runningboardd

Seen it use too much CPU, or know what is missing here? [Open an issue about runningboardd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=runningboardd%3A%20&process=runningboardd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22runningboardd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/runningboardd.md)
