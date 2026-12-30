---
name: "systemstatusd"
summary: "Tracks which apps use the microphone, screen recording or location, so macOS can show its privacy indicators in the menu bar."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SystemStatusServer.framework/Support/systemstatusd"
kind: daemon
launchd_labels: ["com.apple.systemstatusd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemstatusd

Tracks which apps use the microphone, screen recording or location, so macOS can show its privacy indicators in the menu bar.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Orange microphone dot in the menu bar, Screen recording indicator, Location indicator, Control Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about systemstatusd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemstatusd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemstatusd%3A%20&process=systemstatusd) |

## What it does

This root daemon in the private SystemStatusServer framework has no Apple man page; its Mach services include one for publishers and one for activity attribution. One admin's log excerpt shows coreaudiod reporting a recording client, then systemstatusd updating its media data with the recording app.

**History.** A Mac admin's 2022 post says the SystemStatusServer framework was new in macOS Monterey (12).

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemstatusd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemStatusServer.framework/Support/systemstatusd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5.2 to 5.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The audio recording dot no longer appears, so nothing in the menu bar warns that the microphone is in use. ([reported](https://notes.alinpanaitiu.com/Can-we-hide-the-orange-dot-without-disabling-SIP))
- The location indicator no longer appears when an app such as Weather uses location. ([reported](https://notes.alinpanaitiu.com/Can-we-hide-the-orange-dot-without-disabling-SIP))
- locationd, coreaudiod and replayd may use a lot of CPU, as users of an indicator-hiding utility reported after updating to macOS 15.4. ([reported](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24))

## Why it gets busy

- An app that starts and stops a new screen capture stream for every screenshot, since the daemon publishes each change. ([reported](https://github.com/screenpipe/screenpipe/issues/7955))
- Short-lived screen capture helpers whose app name it cannot resolve. One user linked repeated lookup failures in the log to sustained high CPU with Codex Desktop's Chronicle feature. ([reported](https://github.com/openai/codex/issues/24367))

## What you can do

- If screenpipe is running, set its disableScreenshots option to true. In one user's tests, the combined CPU use of the macOS daemons, including this one, fell sharply. **Risk:** screenpipe stops saving images but still captures text. ([reported](https://github.com/screenpipe/screenpipe/issues/7955))
- If Recording Indicator Utility hides the dot, turn the indicator back on there. Users in the thread saw CPU use in locationd, coreaudiod and replayd return to normal. **Risk:** The recording indicator returns. Two users also restarted, so save open work first. ([reported](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24))

## What it can reach

- **Entitlements:** 5, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.systemstatus`, `com.apple.systemstatus.activityattribution`, `com.apple.systemstatus.publisher`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.critical`

**Other:** `com.apple.private.launchservices.entitledtoaccessothersessions`, `com.apple.runningboard.assertions.systemstatusd`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.systemstatusd.plist`: The daemon's launchd job. A developer found that System Integrity Protection blocks deleting it. ([source](https://notes.alinpanaitiu.com/Can-we-hide-the-orange-dot-without-disabling-SIP))

## launchd jobs

- `com.apple.systemstatusd` (daemon): `/System/Library/LaunchDaemons/com.apple.systemstatusd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS: per-screenshot ScreenCaptureKit streams drive ControlCenter/opendirectoryd/systemstatusd CPU via privacy-indicator churn](https://github.com/screenpipe/screenpipe/issues/7955) (GitHub, 2026-11-15): Traces capture streams to Control Center and opendirectoryd, and tests several settings.
2. [Codex Desktop Chronicle screen-capture helper repeatedly triggers macOS systemstatusd high CPU](https://github.com/openai/codex/issues/24367) (GitHub, 2026-05-24): Logs, CPU and power readings tying high CPU to short-lived capture helpers.
3. [Very high CPU usage after upgrading to 15.4 when idle](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24) (GitHub, 2025): Side effects of hiding the indicator, and the developer's command to reload the daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss systemstatusd

Seen it use too much CPU, or know what is missing here? [Open an issue about systemstatusd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemstatusd%3A%20&process=systemstatusd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemstatusd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/systemstatusd.md)
