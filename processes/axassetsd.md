---
name: "axassetsd"
summary: "Probably manages text-to-speech voices and other assets for macOS accessibility features, and tells apps which voices are available."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AXAssetLoader.framework/Support/axassetsd"
kind: agent
launchd_labels: ["com.apple.accessibility.axassetsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# axassetsd

Probably manages text-to-speech voices and other assets for macOS accessibility features, and tells apps which voices are available.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/axassetsd)

## Why it gets busy

- Voice discovery, for example while a developer tests a third-party speech extension. ([github.com](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md), reported)
- Probably when a system voice is downloaded or removed in Read & Speak settings. (inferred)

## What you can do

- For speech extension developers: if axassetsd crashes during voice discovery, test without the extension's outgoing network entitlement, which restored discovery on macOS 27.3 beta build 26C5035r. **Risk:** The extension loses its own network access. Tested by one developer on one beta build. ([github.com](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md), reported)
- On macOS Sonoma, if browsers and speech processes including axassetsd crash together, move ~/Library/Preferences/com.apple.SpeakSelection.plist to the Desktop. Users in 2024 said this stopped the crashes. **Risk:** Speech settings may reset, and some users said the crashes came back. Keep the moved file as a backup. ([discussions.apple.com](https://web.archive.org/web/20261116085501/https://discussions.apple.com/thread/255622280), reported, not rechecked)

## Is axassetsd a virus?

The genuine axassetsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.axassetsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AXAssetLoader.framework/Support/axassetsd`.

## Can I disable axassetsd?

- Downloaded voices can be missing for software that runs without a logged-in user, because per-user agents do not run there. ([github.com](https://github.com/dokterbob/macos-speech-server/pull/33), reported)
- The system voice picker can be empty for a time after a crash during voice discovery. ([github.com](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md), reported)

## What does axassetsd do?

This per-user agent starts at login, registers two Mach services for accessibility voices, links Apple's TextToSpeech and SiriTTSService frameworks, and has entitlements to work with system assets and host audio units. One developer saw it render a system voice on a macOS 27.3 beta, and its voice banking entitlement suggests a link to Personal Voice, but no source found confirms that link.

**Starts.** At login.

**Connected with.** System voice, Read & Speak (Spoken Content in earlier versions), Downloaded system voices, Third-party speech voices.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0.1 s in 30 minutes, 1.52 s in the first hour after startup |
| Wakeups, idle desktop | 523 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceVoiceBanking`.
- **Entitlements:** 23, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.axassetsd.service`, `com.apple.accessibility.voices`, `com.apple.accessibility.voices.admin`.
- **Network:** Its entitlements allow outgoing and incoming connections. Apple says system voices are downloaded from Apple, but no source found shows whether this process connects itself.

<details><summary>All 23 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.coreaudio.allow-au-extensions-daemon`
- `com.apple.private.ignore-preferences-size-limits`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.audio-unit-host`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-register.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.security.ts.tmpdir`
- `com.apple.trial.client`
- `com.apple.voicebanking.services`
- `inter-app-audio`

</details>

## launchd jobs

- `com.apple.accessibility.axassetsd` (agent): `/System/Library/LaunchAgents/com.apple.accessibility.axassetsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [VoiceGarden macOS network spike](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md) (GitHub): Test notes on an axassetsd crash caused by a speech extension with a network entitlement, and what avoided it.
2. [VoiceGarden-AVSynth](https://github.com/openassistive/VoiceGarden-AVSynth) (GitHub): How to tell an axassetsd crash from slow voice discovery when testing a speech extension.
3. [docs: warn that the system service cannot use downloaded macOS voices](https://github.com/dokterbob/macos-speech-server/pull/33) (GitHub, 2026-09-14): Why a system service sees fewer voices than a logged-in user, with voice counts.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about axassetsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=axassetsd%3A%20&process=axassetsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22axassetsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
