---
name: "MirrorDisplays"
summary: "Probably a small Displays settings helper for mirroring options, such as the mirroring menu bar item in older macOS versions."
summary_basis: inferred
path: "/System/Library/PreferencePanes/Displays.prefPane/Contents/Resources/MirrorDisplays.app/Contents/MacOS/MirrorDisplays"
kind: agent
launchd_labels: ["com.apple.preference.displays.MirrorDisplays"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MirrorDisplays

Probably a small Displays settings helper for mirroring options, such as the mirroring menu bar item in older macOS versions.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mirrordisplays)

## Why it gets busy

- On macOS High Sierra, the agent could exit at once and be restarted by launchd about every 10 to 30 seconds, filling the system log. ([qastack.com.de](https://qastack.com.de/apple/304745/mirrordisplays-error-every-30-seconds-in-systemlog), reported)

## What you can do

- On macOS High Sierra, for repeated "Service only ran for 0 seconds" log entries, turn off "Show mirroring options in the menu bar when available" in Displays settings, then reboot. **Risk:** Removes the mirroring menu bar item. Results were mixed: some users said the messages returned after the reboot. Not confirmed for current macOS versions. ([qastack.com.de](https://qastack.com.de/apple/304745/mirrordisplays-error-every-30-seconds-in-systemlog), reported)

## Is MirrorDisplays a virus?

The genuine MirrorDisplays is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.preference.displays.MirrorDisplays"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PreferencePanes/Displays.prefPane/Contents/Resources/MirrorDisplays.app/Contents/MacOS/MirrorDisplays`.

## What does MirrorDisplays do?

A launchd agent starts this app, stored inside the Displays preference pane, as the logged-in user. No Apple page describing it was found, and its exact job on macOS 27 is not confirmed.

**Starts.** On demand.

**Connected with.** Displays settings, Display mirroring.

**History.** It was present in macOS High Sierra (10.13), where users reported repeated launchd log errors in 2018; its first appearance is not known.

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

## launchd jobs

- `com.apple.preference.displays.MirrorDisplays` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.preference.displays.MirrorDisplays.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about MirrorDisplays](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MirrorDisplays%3A%20&process=MirrorDisplays) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MirrorDisplays%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
