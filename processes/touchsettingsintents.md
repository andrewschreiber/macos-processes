---
name: "TouchSettingsIntents"
summary: "Probably offers touch display settings as actions for Shortcuts, Siri and Spotlight. No source found describes it by name."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/TouchSettingsIntents.appex/Contents/MacOS/TouchSettingsIntents"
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

# TouchSettingsIntents

Probably offers touch display settings as actions for Shortcuts, Siri and Spotlight. No source found describes it by name.

macOS 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/touchsettingsintents)

## Is TouchSettingsIntents a virus?

The genuine TouchSettingsIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Touch-Settings.extension.intents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/TouchSettingsIntents.appex/Contents/MacOS/TouchSettingsIntents`.

## Can I disable TouchSettingsIntents?

- Touch settings actions in Shortcuts, Siri or Spotlight would probably be missing or fail. (inferred)

## What does TouchSettingsIntents do?

This sandboxed app extension in the system ExtensionKit folder links Apple's App Intents framework, whose extensions Apple describes as lightweight separate processes that handle intents without launching the full app. Which settings it covers is not confirmed, but its identifier says Touch-Settings while the Touch ID pane uses com.apple.Touch-ID-Settings.extension, so the Touch Display pane is the more likely match.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** System Settings \> Touch Display (probable), Shortcuts (probable), Siri (probable), Spotlight (probable).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about TouchSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TouchSettingsIntents%3A%20&process=TouchSettingsIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TouchSettingsIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
