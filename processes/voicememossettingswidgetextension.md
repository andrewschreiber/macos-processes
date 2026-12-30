---
name: "VoiceMemosSettingsWidgetExtension"
summary: "Probably a WidgetKit extension that supplies a widget or control tied to Apple's Voice Memos settings. No source found describes it."
summary_basis: inferred
path: "/System/Applications/VoiceMemos.app/Contents/PlugIns/VoiceMemosSettingsWidgetExtension.appex/Contents/MacOS/VoiceMemosSettingsWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# VoiceMemosSettingsWidgetExtension

Probably a WidgetKit extension that supplies a widget or control tied to Apple's Voice Memos settings. No source found describes it.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Voice Memos |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about VoiceMemosSettingsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VoiceMemosSettingsWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VoiceMemosSettingsWidgetExtension%3A%20&process=VoiceMemosSettingsWidgetExtension) |

## What it does

The sandboxed extension sits in the PlugIns folder of VoiceMemos.app, links WidgetKit, SwiftUI and AppIntents, and has entitlements for shared app group data and reading and writing some shared preferences. Which widget or control it provides, and where that appears, is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.VoiceMemos.VoiceMemosSettingsWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/VoiceMemos.app/Contents/PlugIns/VoiceMemosSettingsWidgetExtension.appex/Contents/MacOS/VoiceMemosSettingsWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.appintents-attribution-override`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-write`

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

## Discuss VoiceMemosSettingsWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about VoiceMemosSettingsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VoiceMemosSettingsWidgetExtension%3A%20&process=VoiceMemosSettingsWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VoiceMemosSettingsWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/voicememossettingswidgetextension.md)
