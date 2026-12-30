---
name: "Diagnostics Reporter"
summary: "Asks the user to send feedback and diagnostic logs to Apple after a kernel panic or certain serious crashes. Its manual page says it prompts on seed and internal builds."
summary_basis: documented
path: "/System/Library/CoreServices/Diagnostics Reporter.app/Contents/MacOS/Diagnostics Reporter"
kind: agent
launchd_labels: ["com.apple.DiagnosticsReporter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Diagnostics Reporter

Asks the user to send feedback and diagnostic logs to Apple after a kernel panic or certain serious crashes. Its manual page says it prompts on seed and internal builds.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/diagnostics-reporter)

## Why it gets busy

- A panic log is in /var/db/PanicReporter, or an ALE crash log is in /var/db/DiagnosticsReporter. ([keith.github.io](https://keith.github.io/xcode-man-pages/DiagnosticsReporter.8.html), documented)
- A broken symbolic link in /var/db/DiagnosticsReporter keeps the folder from being empty, so launchd restarts the app about every 10 seconds. ([dreness.com](https://dreness.com/blog/archives/602700), reported)

**Normal or not?** It should start only when a panic or crash log is waiting, and prompt at most twice a day. Restarting every 10 seconds is a fault that one user traced to a broken link.

## What you can do

- If it starts every 10 seconds, check in Terminal whether current.ale.crash in /var/db/DiagnosticsReporter is a symbolic link to a missing report. One user deleted that broken link and the restarts stopped. **Risk:** Needs administrator rights. Confirm that the target is missing first; removing a working link can lose the pending prompt for that crash. ([dreness.com](https://dreness.com/blog/archives/602700), reported)

## Is Diagnostics Reporter a virus?

The genuine Diagnostics Reporter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DiagnosticsReporter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Diagnostics Reporter.app/Contents/MacOS/Diagnostics Reporter`.

## Can I disable Diagnostics Reporter?

- The feedback prompt after a panic or serious crash would probably not appear. ([keith.github.io](https://keith.github.io/xcode-man-pages/DiagnosticsReporter.8.html), inferred)

## What does Diagnostics Reporter do?

launchd starts this app in the user's session when a log is waiting in one of two folders under /var/db. One folder holds panic logs. The other holds what the manual page calls ALE crash logs. In one reported case, the item there was a link to a WindowServer crash report. The manual page is dated February 2021 and says the app will not prompt more than twice a day.

**Starts.** On demand.

**Connected with.** Kernel panic reports, Crash reports, Feedback to Apple on beta (seed) versions of macOS.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 2, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.DumpPanic`

**Other**

- `com.apple.private.feedback.drafting`

</details>

## Files

- `/var/db/PanicReporter/`: Panic logs; one here starts the app. ([source](https://keith.github.io/xcode-man-pages/DiagnosticsReporter.8.html))
- `/var/db/DiagnosticsReporter/`: ALE crash logs; one here starts the app. ([source](https://keith.github.io/xcode-man-pages/DiagnosticsReporter.8.html))
- `/var/db/DiagnosticsReporter/current.ale.crash`: One user in 2023 saw it as a symbolic link to a WindowServer report in /Library/Logs/DiagnosticReports. ([source](https://dreness.com/blog/archives/602700))
- `/System/Library/LaunchAgents/com.apple.DiagnosticsReporter.plist`: The launchd job. In 2023 it listed the two /var/db folders as queue directories. ([source](https://dreness.com/blog/archives/602700))

## launchd jobs

- `com.apple.DiagnosticsReporter` (agent): `/System/Library/LaunchAgents/com.apple.DiagnosticsReporter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Quiesce](https://dreness.com/blog/archives/602700) (dreness.com, 2023-10-09): Traces the 10-second restart loop, with commands, log errors and the launchd job contents.
2. [Diagnostics Reporter(8)](https://keith.github.io/xcode-man-pages/DiagnosticsReporter.8.html) (keith.github.io, 2021-02-06): Copy of Apple's manual page, with launch conditions and the prompt limit.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about Diagnostics Reporter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Diagnostics%20Reporter%3A%20&process=Diagnostics%20Reporter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Diagnostics%20Reporter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
