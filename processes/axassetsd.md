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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | System voice, Read & Speak (Spoken Content in earlier versions), Downloaded system voices, Third-party speech voices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about axassetsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22axassetsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=axassetsd%3A%20&process=axassetsd) |

## What it does

This per-user agent starts at login, registers two Mach services for accessibility voices, links Apple's TextToSpeech and SiriTTSService frameworks, and has entitlements to work with system assets and host audio units. One developer saw it render a system voice on a macOS 27.3 beta, and its voice banking entitlement suggests a link to Personal Voice, but no source found confirms that link.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.axassetsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AXAssetLoader.framework/Support/axassetsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0.1 s in 30 minutes, 1.52 s in the first hour after startup |
| Wakeups, idle desktop | 523 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Downloaded voices can be missing for software that runs without a logged-in user, because per-user agents do not run there. ([reported](https://github.com/dokterbob/macos-speech-server/pull/33))
- The system voice picker can be empty for a time after a crash during voice discovery. ([reported](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md))

## Why it gets busy

- Voice discovery, for example while a developer tests a third-party speech extension. ([reported](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md))
- Probably when a system voice is downloaded or removed in Read & Speak settings. (inferred)

## What you can do

- For speech extension developers: if axassetsd crashes during voice discovery, test without the extension's outgoing network entitlement, which restored discovery on macOS 27.3 beta build 26C5035r. **Risk:** The extension loses its own network access. Tested by one developer on one beta build. ([reported](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md))
- On macOS Sonoma, if browsers and speech processes including axassetsd crash together, move ~/Library/Preferences/com.apple.SpeakSelection.plist to the Desktop. Users in 2024 said this stopped the crashes. **Risk:** Speech settings may reset, and some users said the crashes came back. Keep the moved file as a backup. ([reported](https://web.archive.org/web/20261116085501/https://discussions.apple.com/thread/255622280), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceVoiceBanking`.
- **Entitlements:** 23, among them private user data (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.axassetsd.service`, `com.apple.accessibility.voices`, `com.apple.accessibility.voices.admin`.
- **Network:** Its entitlements allow outgoing and incoming connections. Apple says system voices are downloaded from Apple, but no source found shows whether this process connects itself.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.coreaudio.allow-au-extensions-daemon`, `com.apple.private.ignore-preferences-size-limits`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.audio-unit-host`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-register.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `com.apple.voicebanking.services`, `inter-app-audio`

</details>

## launchd jobs

- `com.apple.accessibility.axassetsd` (agent): `/System/Library/LaunchAgents/com.apple.accessibility.axassetsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [VoiceGarden macOS network spike](https://github.com/openassistive/VoiceGarden-AVSynth/blob/main/tests/macos-network-spike/README.md) (GitHub): Test notes on an axassetsd crash caused by a speech extension with a network entitlement, and what avoided it.
2. [VoiceGarden-AVSynth](https://github.com/openassistive/VoiceGarden-AVSynth) (GitHub): How to tell an axassetsd crash from slow voice discovery when testing a speech extension.
3. [docs: warn that the system service cannot use downloaded macOS voices](https://github.com/dokterbob/macos-speech-server/pull/33) (GitHub, 2026-09-14): Why a system service sees fewer voices than a logged-in user, with voice counts.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss axassetsd

Seen it use too much CPU, or know what is missing here? [Open an issue about axassetsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=axassetsd%3A%20&process=axassetsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22axassetsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/axassetsd.md)
