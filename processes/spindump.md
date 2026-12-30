---
name: "spindump"
summary: "Records process activity over a short time and writes a report, when an unresponsive app is force quit or by hand."
summary_basis: documented
path: "/usr/sbin/spindump"
kind: daemon
launchd_labels: ["com.apple.spindump"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spindump

Records process activity over a short time and writes a report, when an unresponsive app is force quit or by hand.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Force Quit, Activity Monitor (Spindump option), Hang reports in /Library/Logs/DiagnosticReports, Problem reports sent to Apple |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about spindump](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spindump%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spindump%3A%20&process=spindump) |

## What it does

For normal app force quits, it can show a dialog that offers more details or sends a report to Apple. Run by hand, it samples user and kernel call stacks for every process, by default for 10 seconds at 10 millisecond intervals, and can reformat saved spindump, tailspin and stackshot files.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.spindump"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/spindump`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 6.42 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 11 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.spindump`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Reports for force-quit unresponsive apps would probably not be created. (inferred)
- Activity Monitor's Spindump option would probably fail. (inferred)

## Why it gets busy

- It is creating a report after an unresponsive app was force quit. ([documented](https://keith.github.io/xcode-man-pages/spindump.8.html))
- Someone chose Spindump in Activity Monitor or ran the command, which MathWorks warns can take several minutes. ([reported](https://au.mathworks.com/matlabcentral/answers/2108701-what-files-should-i-provide-if-matlab-freezes-on-a-mac))
- A 2018 bug report says spindump and tailspind ran constantly on a macOS 10.14 beta, using at least one core each. ([reported](http://www.openradar.me/42803599), not rechecked)

## What you can do

- See which app the newest reports in /Library/Logs/DiagnosticReports/ name. If one keeps appearing, update it or report the hang to its developer. **Risk:** Reading changes nothing. Reports list processes on the Mac, so review them before sharing. (inferred)

## What it can reach

- **Entitlements:** 26, among them protected system storage (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.libquitd`, `com.apple.spindump`, `com.apple.spinreporterd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.spindump`

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`, `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.diagnosticpipeline.request`, `com.apple.duet.activityscheduler.allow`, `com.apple.lsapplicationproxy.deviceidentifierforvendor`, `com.apple.modelmanager.query`, `com.apple.private.applesmc.user-access`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.logging.diagnostic`, `com.apple.private.logging.stream`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.roots-installed-read-only`, `com.apple.private.stackshot`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.signpostsupport.notification.listen`, `com.apple.system-task-ports.read`, `com.apple.tailspin.dump-output`, `com.apple.trial.status.deployment-environment.allow`, `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `/Library/Logs/DiagnosticReports/`: Reports from force quits of unresponsive apps. ([source](https://keith.github.io/xcode-man-pages/spindump.8.html))
- `<appname>_<pid>.spindump.txt`: Default file name when -o gives a directory in a manual run.

## launchd jobs

- `com.apple.spindump` (daemon): `/System/Library/LaunchDaemons/com.apple.spindump.plist`

## Security history

- [CVE-2022-32807](https://support.apple.com/fr-afri/102891), fixed in macOS Monterey 12.5: An app may be able to overwrite arbitrary files.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Application Hang issue](https://developer.apple.com/forums/thread/671447) (Apple Developer Forums, 2021-01): An Apple engineer reads a real spindump and explains the sample counts.
2. [spindump(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/spindump.8.html) (keith.github.io, 2016-04-19): Web copy of Apple's man page with command options.
3. [Run system diagnostics in Activity Monitor on Mac](https://support.apple.com/en-gu/guide/activity-monitor/actmntr2225/mac) (Apple Support): Apple's list of Activity Monitor diagnostics, including Spindump, Sample Process and System Diagnostics.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss spindump

Seen it use too much CPU, or know what is missing here? [Open an issue about spindump](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spindump%3A%20&process=spindump) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spindump%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spindump.md)
