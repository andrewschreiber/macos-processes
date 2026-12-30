---
name: "ReportGPURestart"
summary: "Probably tells the logged-in user about a graphics processor (GPU) restart after the system has saved a diagnostic report."
summary_basis: inferred
path: "/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/ReportGPURestart"
kind: agent
launchd_labels: ["com.apple.ReportGPURestart"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ReportGPURestart

Probably tells the logged-in user about a graphics processor (GPU) restart after the system has saved a diagnostic report.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/reportgpurestart)

## Why it gets busy

- A GPU restart puts an item in /var/db/GPURestartReporter, which the job watched in an older configuration. ([discussions.apple.com](https://web.archive.org/web/20261116224157/https://discussions.apple.com/thread/6414852), reported, not rechecked)
- On OS X Yosemite, one user saw it triggered repeatedly by a leftover link in that folder to a missing report. ([discussions.apple.com](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475), reported, not rechecked)

## What you can do

- If a graphics alert keeps returning, look for .gpuRestart files in /Library/Logs/DiagnosticReports and a stale link in /var/db/GPURestartReporter; one Yosemite user stopped it by moving both away. **Risk:** Reported in 2014, not confirmed on current macOS, and did not help everyone. Keep a copy of the reports as evidence of a possible GPU failure. ([discussions.apple.com](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475), reported, not rechecked)

## Is ReportGPURestart a virus?

The genuine ReportGPURestart is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReportGPURestart"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/ReportGPURestart`.

## Can I disable ReportGPURestart?

- Probably the user is no longer told about a GPU restart, but stopping this process would not prevent graphics faults. (inferred)

## What does ReportGPURestart do?

It is a launchd agent that runs as the logged-in user. An older copy of its job, posted on Apple Community, shows it watching the folder /var/db/GPURestartReporter and starting when something appears there. A separate job, DumpGPURestart, was tied to GPU restart reports from the kernel and logged the gpuRestart report. Apple has no man page for it, and these details come from old systems, so macOS 27 may differ.

**Starts.** On demand.

**Connected with.** Graphics and display, Crash and diagnostic reports.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/GPURestartReporter`: Queue folder the job watched in an older configuration; a user found a link to a report file in it. ([source](https://web.archive.org/web/20261116224157/https://discussions.apple.com/thread/6414852))
- `/Library/Logs/DiagnosticReports/Kernel_<date>_<computer name>.gpuRestart`: The GPU restart reports, written by DumpGPURestart, not this process, according to a user report. ([source](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475))

## launchd jobs

- `com.apple.ReportGPURestart` (agent): `/System/Library/LaunchAgents/com.apple.ReportGPURestart.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Recurring error: A graphics problem has been detected](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475) (Apple Community, 2014-10, archived copy): Yosemite users compare causes of a repeating graphics alert, including the stale link.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ReportGPURestart](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportGPURestart%3A%20&process=ReportGPURestart) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportGPURestart%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
