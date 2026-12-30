---
name: "sysmond"
summary: "Collects data on running processes, such as CPU and memory use, for Activity Monitor."
summary_basis: reported
path: "/usr/libexec/sysmond"
kind: daemon
launchd_labels: ["com.apple.sysmond"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sysmond

Collects data on running processes, such as CPU and memory use, for Activity Monitor.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Activity Monitor |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about sysmond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysmond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysmond%3A%20&process=sysmond) |

## What it does

Apple's man page says not to run it directly; launchd runs it as root. Developers who examined Activity Monitor report that it requests data through a private library, libsysmon.dylib, and one found that only programs with Apple's restricted com.apple.sysmond.client entitlement can connect.

**History.** The man page is dated May 11, 2010. OS X Yosemite 10.10.2 and Security Update 2015-001 fixed a flaw that let a local app gain root privileges.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sysmond"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sysmond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.5 MB |
| CPU time, idle desktop | 0.13 s in 30 minutes, 0.25 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.3 to 1.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Activity Monitor would probably show missing or stale process figures. ([inferred](https://www.bazhenov.me/posts/activity-monitor-anatomy/))

## Why it gets busy

- Activity Monitor is open, even just as a live monitor in the Dock. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))
- Activity Monitor's Memory tab is in use, or you just switched from it to the CPU tab. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))
- Activity Monitor is set to a short update interval. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))

**Normal or not?** Reports describe CPU use that rises while Activity Monitor is open and drops after you leave the Memory tab or quit. Load that continues with the app closed does not fit.

## What you can do

- Set a longer update interval in Activity Monitor. **Risk:** Short spikes are easier to miss. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))
- Switch from Activity Monitor's Memory tab to another tab, then give CPU use time to drop. **Risk:** No live memory view meanwhile. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))
- Quit Activity Monitor and other system monitoring apps. **Risk:** No live monitoring until reopened. ([reported](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.sysmond`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.system-task-ports.read`

</details>

## launchd jobs

- `com.apple.sysmond` (daemon): `/System/Library/LaunchDaemons/com.apple.sysmond.plist`

## Security history

- [CVE-2014-8835](https://support.apple.com/en-us/ht204244), fixed in OS X Yosemite 10.10.2 and Security Update 2015-001: A malicious application may be able to execute arbitrary code with root privileges.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Activity Monitor Anatomy](https://www.bazhenov.me/posts/activity-monitor-anatomy/) (bazhenov.me, 2025-07-20): How Activity Monitor gets memory figures and why other programs cannot query sysmond.
2. [sysmond on Mac Using High CPU? Here's the Likely Reason & How to Fix It](https://osxdaily.com/2024/06/01/sysmond-high-cpu-use-mac-reason-fix/) (OSXDaily, 2024-06-01): The CPU spike linked to the Memory tab and how to reduce it.
3. [Obtaining CPU usage by process](https://developer.apple.com/forums/thread/655349) (Apple Developer Forums, 2020-07): Developers discuss Activity Monitor's private library and other ways to read CPU use per process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss sysmond

Seen it use too much CPU, or know what is missing here? [Open an issue about sysmond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysmond%3A%20&process=sysmond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysmond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sysmond.md)
