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

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/voicememossettingswidgetextension)

## Is VoiceMemosSettingsWidgetExtension a virus?

The genuine VoiceMemosSettingsWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.VoiceMemos.VoiceMemosSettingsWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/VoiceMemos.app/Contents/PlugIns/VoiceMemosSettingsWidgetExtension.appex/Contents/MacOS/VoiceMemosSettingsWidgetExtension`.

## What does VoiceMemosSettingsWidgetExtension do?

The sandboxed extension sits in the PlugIns folder of VoiceMemos.app, links WidgetKit, SwiftUI and AppIntents, and has entitlements for shared app group data and reading and writing some shared preferences. Which widget or control it provides, and where that appears, is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Voice Memos.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Other**

- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about VoiceMemosSettingsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VoiceMemosSettingsWidgetExtension%3A%20&process=VoiceMemosSettingsWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VoiceMemosSettingsWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
