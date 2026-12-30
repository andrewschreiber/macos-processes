---
name: "MobileTimerIntents"
summary: "Probably lets Siri and Shortcuts work with Clock timers and alarms. No source found describes it by name."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileTimer.framework/PlugIns/MobileTimerIntents.appex/Contents/MacOS/MobileTimerIntents"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MobileTimerIntents

Probably lets Siri and Shortcuts work with Clock timers and alarms. No source found describes it by name.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Clock, Siri, Shortcuts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about MobileTimerIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileTimerIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileTimerIntents%3A%20&process=MobileTimerIntents) |

## What it does

This sandboxed app extension in Apple's private MobileTimer framework links the Intents framework and holds the com.apple.private.mobiletimerd entitlement. A developer blog says the Clock app uses that entitlement to talk to the mobile timer daemon, so the extension probably passes requests to it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobiletimer-framework.MobileTimerIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileTimer.framework/PlugIns/MobileTimerIntents.appex/Contents/MacOS/MobileTimerIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri or Shortcuts requests to set or change Clock timers and alarms would probably fail. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.mobiletimerd`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MobileTimerIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about MobileTimerIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileTimerIntents%3A%20&process=MobileTimerIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileTimerIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobiletimerintents.md)
