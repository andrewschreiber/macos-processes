---
name: "GameControllerSettingsIntents"
summary: "Probably exposes Game Controllers settings as App Intents for Shortcuts, Siri and Spotlight. No public description was found."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/GameControllerSettingsIntents.appex/Contents/MacOS/GameControllerSettingsIntents"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GameControllerSettingsIntents

Probably exposes Game Controllers settings as App Intents for Shortcuts, Siri and Spotlight. No public description was found.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Game Controllers in System Settings |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about GameControllerSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameControllerSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameControllerSettingsIntents%3A%20&process=GameControllerSettingsIntents) |

## What it does

This sandboxed ExtensionKit extension ships with macOS and has the signing identifier com.apple.Game-Controller-Settings.AppIntents. No launchd job was found, so the system probably starts it on demand, and its specific actions are not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Game-Controller-Settings.AppIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/GameControllerSettingsIntents.appex/Contents/MacOS/GameControllerSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss GameControllerSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about GameControllerSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameControllerSettingsIntents%3A%20&process=GameControllerSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameControllerSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/gamecontrollersettingsintents.md)
