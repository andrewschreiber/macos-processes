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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Displays settings, Display mirroring |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about MirrorDisplays](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MirrorDisplays%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MirrorDisplays%3A%20&process=MirrorDisplays) |

## What it does

A launchd agent starts this app, stored inside the Displays preference pane, as the logged-in user. No Apple page describing it was found, and its exact job on macOS 27 is not confirmed.

**History.** It was present in macOS High Sierra (10.13), where users reported repeated launchd log errors in 2018; its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.preference.displays.MirrorDisplays"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PreferencePanes/Displays.prefPane/Contents/Resources/MirrorDisplays.app/Contents/MacOS/MirrorDisplays`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- On macOS High Sierra, the agent could exit at once and be restarted by launchd about every 10 to 30 seconds, filling the system log. ([reported](https://qastack.com.de/apple/304745/mirrordisplays-error-every-30-seconds-in-systemlog))

## What you can do

- On macOS High Sierra, for repeated "Service only ran for 0 seconds" log entries, turn off "Show mirroring options in the menu bar when available" in Displays settings, then reboot. **Risk:** Removes the mirroring menu bar item. Results were mixed: some users said the messages returned after the reboot. Not confirmed for current macOS versions. ([reported](https://qastack.com.de/apple/304745/mirrordisplays-error-every-30-seconds-in-systemlog))

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.preference.displays.MirrorDisplays` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.preference.displays.MirrorDisplays.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss MirrorDisplays

Seen it use too much CPU, or know what is missing here? [Open an issue about MirrorDisplays](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MirrorDisplays%3A%20&process=MirrorDisplays) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MirrorDisplays%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mirrordisplays.md)
