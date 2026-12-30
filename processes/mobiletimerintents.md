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

macOS 13 to 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/mobiletimerintents)

## Is MobileTimerIntents a virus?

The genuine MobileTimerIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobiletimer-framework.MobileTimerIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileTimer.framework/PlugIns/MobileTimerIntents.appex/Contents/MacOS/MobileTimerIntents`.

## Can I disable MobileTimerIntents?

- Siri or Shortcuts requests to set or change Clock timers and alarms would probably fail. (inferred)

## What does MobileTimerIntents do?

This sandboxed app extension in Apple's private MobileTimer framework links the Intents framework and holds the com.apple.private.mobiletimerd entitlement. A developer blog says the Clock app uses that entitlement to talk to the mobile timer daemon, so the extension probably passes requests to it.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Clock, Siri, Shortcuts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.private.mobiletimerd`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about MobileTimerIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileTimerIntents%3A%20&process=MobileTimerIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileTimerIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
