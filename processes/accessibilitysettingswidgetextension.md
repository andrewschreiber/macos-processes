---
name: "AccessibilitySettingsWidgetExtension"
summary: "Probably supplies widgets or controls that show and change Accessibility settings outside System Settings; Apple does not document it."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/AccessibilitySettingsWidgetExtension.appex/Contents/MacOS/AccessibilitySettingsWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AccessibilitySettingsWidgetExtension

Probably supplies widgets or controls that show and change Accessibility settings outside System Settings; Apple does not document it.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Accessibility settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about AccessibilitySettingsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccessibilitySettingsWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccessibilitySettingsWidgetExtension%3A%20&process=AccessibilitySettingsWidgetExtension) |

## What it does

This app extension in the macOS system folder links WidgetKit, SwiftUI and AppIntents, and its entitlements cover the universal access service, accessibility preferences, Live Transcription, speech and hearing functions, but no source confirms which widgets or controls it provides. It has no launchd job, so another system process probably starts it on demand.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AccessibilitySettingsWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/AccessibilitySettingsWidgetExtension.appex/Contents/MacOS/AccessibilitySettingsWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, camera, keyboard and mouse events, microphone, `kTCCServiceSpeechRecognition`, `kTCCServiceVoiceBanking`.
- **Entitlements:** 54, among them private user data (4), protected system storage (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.delete`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.preferences`, `com.apple.private.security.storage.universalaccess`

**Other:** `NSCameraUsageDescription`, `com.apple.AudioAccessoryServices`, `com.apple.CommCenter.fine-grained`, `com.apple.SiriTTSTrainingAgent.training`, `com.apple.accessibility.LiveTranscriptionAgent`, `com.apple.accessibility.LiveTranscriptionAgent.xpc`, `com.apple.accessibility.axassets`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.assistant.dictation.prerecorded`, `com.apple.bluetooth.system`, `com.apple.bluetooth.xpc`, `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.corespeech.corespeechd.xpc`, `com.apple.corespeech.xpc`, `com.apple.mediaremoted.xpc`, `com.apple.private.CommandAndControl.utility`, `com.apple.private.acccessibility.motionTrackingClient`, `com.apple.private.accessibility.setVoiceOverAllowedCommands`, `com.apple.private.accessibility.visuals`, `com.apple.private.admin.writeconfig`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.avfoundation.capture.nonstandard-client.allow`, `com.apple.private.bmk.allow`, `com.apple.private.corespeech.corespeechd.xpc`, `com.apple.private.corespeech.xpc`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.private.viewbridge.window.level`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.audio-unit-host`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.local-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.temporary-exception.user-preference.write`, `com.apple.shortcuts.background-running`, `com.apple.shortcuts.library-read-access`, `com.apple.telephonyutilities.callservicesd`, `com.apple.trial.client`, `com.apple.universalaccessd`, `com.apple.universalaccessd.running`, `com.apple.universalaccessd.startup`, `com.apple.voicebanking.services`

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

## Discuss AccessibilitySettingsWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about AccessibilitySettingsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccessibilitySettingsWidgetExtension%3A%20&process=AccessibilitySettingsWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccessibilitySettingsWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/accessibilitysettingswidgetextension.md)
