---
name: "Live Captions"
summary: "Turns speech in Mac audio or from the microphone into on-screen text in real time, as an accessibility feature."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AccessibilitySharedSupport.framework/Versions/A/Resources/Live Captions.app/Contents/MacOS/Live Captions"
kind: agent
launchd_labels: ["com.apple.accessibility.LiveTranscriptionAgent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Live Captions

Turns speech in Mac audio or from the microphone into on-screen text in real time, as an accessibility feature.

macOS 14, 15, 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/live-captions)

## Why it gets busy

- Speech is being captioned, which Apple says uses additional power. ([support.apple.com](https://support.apple.com/guide/facetime/fctmcd23d9be/mac), documented)
- Language data downloads when Live Captions is first turned on. Apple does not say which process downloads it. ([support.apple.com](https://support.apple.com/guide/mac-help/mchldd11f4fd), documented)

**Normal or not?** The captions window hides itself when no audio is detected.

## What you can do

- To pause captions, click the Live Captions icon in the menu bar and choose Stop Live Captions (wording from Apple's macOS 13 guide). **Risk:** No captions appear until you choose Start Live Captions. The feature itself stays on. ([support.apple.com](https://support.apple.com/ta-in/guide/mac-help/mchldd11f4fd/13.0/mac/13.0), documented)
- To caption calls only, turn on Live Captions in FaceTime in System Settings \> Accessibility \> Live Captions. **Risk:** Other apps are no longer captioned. ([support.apple.com](https://support.apple.com/guide/mac-help/mchla0b36db8), documented)
- If the captions window is only a gray box while DisplayLink Manager is in use, stop screen sharing there. One user on macOS 15.3.1 said this brought captions back. **Risk:** Displays that depend on DisplayLink Manager will probably go dark meanwhile. ([displaylink.org](https://www.displaylink.org/forum/showthread.php?p=97917), reported)

## Is Live Captions a virus?

The genuine Live Captions is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.LiveTranscriptionAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AccessibilitySharedSupport.framework/Versions/A/Resources/Live Captions.app/Contents/MacOS/Live Captions`.

## Can I disable Live Captions?

- Real-time captions of Mac audio and microphone speech. (inferred)
- Live Captions output to a braille display used with VoiceOver. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Live Captions: turn off Live Captions.

## What does Live Captions do?

It is an app inside a private accessibility framework, started by a launchd agent as the logged-in user, with entitlements for microphone input and system-wide audio taps. It is available only on Macs with Apple silicon, and not in all languages or regions.

**Starts.** On demand.

**Connected with.** Live Captions (System Settings \> Accessibility), Live Captions in FaceTime, Live Captions on a braille display with VoiceOver, Accessibility Shortcuts.

**History.** Apple announced it for iPhone, iPad and Mac in May 2022, and its macOS 13 user guide lists it as a beta.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, microphone, `kTCCServiceSpeechRecognition`.
- **Entitlements:** 10, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.LiveTranscriptionAgent`.
- **Network:** Turning it on for the first time downloads language data and requires an internet connection. Apple says that audio is processed on the device.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.assistant.dictation.prerecorded`
- `com.apple.coreaudio.app-tap`
- `com.apple.coreaudio.private.SystemWideTap`
- `com.apple.private.accessibility.audioOutputDevice.accessOutput`
- `com.apple.private.audio.interprocess-tap`
- `com.apple.private.audio.unitap`
- `com.apple.security.device.audio-input`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.sysmond.client`

</details>

## launchd jobs

- `com.apple.accessibility.LiveTranscriptionAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessibility.LiveTranscriptionAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Get captions of spoken and computer audio on Mac](https://support.apple.com/guide/mac-help/mchldd11f4fd) (Apple Support): Apple's steps, with hardware and language limits.
2. [Change Live Captions settings for accessibility on Mac](https://support.apple.com/guide/mac-help/mchla0b36db8) (Apple Support): Lists every setting, including font, colors, language and the FaceTime-only option.
3. [MacOS Sonoma: live captions grayed](https://www.displaylink.org/forum/showthread.php?p=97917) (DisplayLink Forum, 2023-10-24): Two users report a gray captions box, one with a docking station and one with DisplayLink Manager, on macOS 14.0 and 15.3.1.
4. [Use Live Captions with VoiceOver on Mac](https://support.apple.com/guide/voiceover/vo5edb752de5/mac) (Apple Support): Reading captions on a braille display and switching the audio source.
5. [Apple previews innovative accessibility features](https://www.apple.com/sg/newsroom/2022/05/apple-previews-innovative-accessibility-features/) (Apple Newsroom, 2022-05): The original announcement, with first languages and supported hardware.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about Live Captions](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Live%20Captions%3A%20&process=Live%20Captions) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Live%20Captions%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
