---
name: "voicebankingd"
summary: "Probably the background service for Personal Voice, Apple's synthetic copy of your voice. It appears to manage stored voices, training requests and iCloud sharing."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/TextToSpeechVoiceBankingSupport.framework/Support/voicebankingd"
kind: agent
launchd_labels: ["com.apple.voicebankingd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# voicebankingd

Probably the background service for Personal Voice, Apple's synthetic copy of your voice. It appears to manage stored voices, training requests and iCloud sharing.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/voicebankingd)

## Why it gets busy

- A new Personal Voice is being prepared, which this process probably coordinates. Apple says tuning runs overnight on the device while it is charging, locked and on Wi-Fi. ([machinelearning.apple.com](https://machinelearning.apple.com/research/personal-voice), inferred)
- Personal Voices may be syncing because Share across devices is on. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl4b5f02ec/mac), inferred)

## What you can do

- If a new Personal Voice does not finish preparing, leave the device charging, locked and on Wi-Fi overnight, the training conditions on Apple's research page. **Risk:** No data risk known; Apple does not present this as a fix for this process. ([machinelearning.apple.com](https://machinelearning.apple.com/research/personal-voice), inferred)

## Is voicebankingd a virus?

The genuine voicebankingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.voicebankingd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TextToSpeechVoiceBankingSupport.framework/Support/voicebankingd`.

## Can I disable voicebankingd?

- Creating, managing or sharing a Personal Voice would probably fail. Live Speech and allowed apps might not be able to use one. (inferred)

## What does voicebankingd do?

This per-user launchd agent in Apple's private TextToSpeechVoiceBankingSupport framework has Mach services including a voice banking store and a notification delegate. Its entitlements also cover privacy permissions and the Siri text-to-speech training agent, which suggests that a separate agent may do the training, but no Apple page found describes the process by name.

**Starts.** On demand.

**Connected with.** Personal Voice (System Settings \> Accessibility \> Speech), Live Speech, Third-party speech apps allowed to use a Personal Voice.

**History.** Apple introduced Personal Voice in May 2023 and lists macOS Sonoma 14 as the oldest version in its Mac guide. No source found says when this process first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSpeechRecognition`, `kTCCServiceVoiceBanking`.
- **Entitlements:** 34, among them private user data (5), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.voicebankingd`, `com.apple.usernotifications.delegate.com.apple.voicebanking.usernotifications`, `com.apple.voicebanking.services`, `com.apple.voicebanking.store`.
- **Network:** Its entitlements allow iCloud (CloudKit and key-value storage) and Apple push notifications. This fits Share across devices, which Apple says stores Personal Voices in iCloud with end-to-end encryption. Exact hosts are not known.

<details><summary>All 34 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`

**Other**

- `application-identifier`
- `com.apple.SiriTTSTrainingAgent.training`
- `com.apple.SystemConfiguration.SCDynamicStore-read-access`
- `com.apple.accessibility.AccessibilityPersonalVoiceAllowSynthesisWhileLocked`
- `com.apple.accessibility.AccessibilityPersonalVoiceUsageOverride`
- `com.apple.accessibility.axassets`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.trial.client`

</details>

## launchd jobs

- `com.apple.voicebankingd` (agent): `/System/Library/LaunchAgents/com.apple.voicebankingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Personal Voice research article](https://machinelearning.apple.com/research/personal-voice) (Apple Machine Learning Research, 2023-12-18): Apple explains the speech models and on-device training, including when it runs, without naming the process.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about voicebankingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=voicebankingd%3A%20&process=voicebankingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22voicebankingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
