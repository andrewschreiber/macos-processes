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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Graphics and display, Crash and diagnostic reports |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ReportGPURestart](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportGPURestart%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportGPURestart%3A%20&process=ReportGPURestart) |

## What it does

It is a launchd agent that runs as the logged-in user. An older copy of its job, posted on Apple Community, shows it watching the folder /var/db/GPURestartReporter and starting when something appears there. A separate job, DumpGPURestart, was tied to GPU restart reports from the kernel and logged the gpuRestart report. Apple has no man page for it, and these details come from old systems, so macOS 27 may differ.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReportGPURestart"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/ReportGPURestart`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the user is no longer told about a GPU restart, but stopping this process would not prevent graphics faults. (inferred)

## Why it gets busy

- A GPU restart puts an item in /var/db/GPURestartReporter, which the job watched in an older configuration. ([reported](https://web.archive.org/web/20261116224157/https://discussions.apple.com/thread/6414852), not rechecked)
- On OS X Yosemite, one user saw it triggered repeatedly by a leftover link in that folder to a missing report. ([reported](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475), not rechecked)

## What you can do

- If a graphics alert keeps returning, look for .gpuRestart files in /Library/Logs/DiagnosticReports and a stale link in /var/db/GPURestartReporter; one Yosemite user stopped it by moving both away. **Risk:** Reported in 2014, not confirmed on current macOS, and did not help everyone. Keep a copy of the reports as evidence of a possible GPU failure. ([reported](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475), not rechecked)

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Recurring error: A graphics problem has been detected](https://web.archive.org/web/20261116190321/https://discussions.apple.com/thread/6596475) (Apple Community, 2014-10, archived copy): Yosemite users compare causes of a repeating graphics alert, including the stale link.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss ReportGPURestart

Seen it use too much CPU, or know what is missing here? [Open an issue about ReportGPURestart](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportGPURestart%3A%20&process=ReportGPURestart) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportGPURestart%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/reportgpurestart.md)
