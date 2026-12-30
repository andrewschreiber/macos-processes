---
name: "com.apple.speech.speechsynthesisd"
summary: "Turns text into speech for apps and macOS features, loading the voices that speak it."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Frameworks/SpeechSynthesis.framework/Resources/com.apple.speech.speechsynthesisd"
kind: agent
launchd_labels: ["com.apple.speech.speechsynthesisd.arm64","com.apple.speech.speechsynthesisd.x86_64"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.speech.speechsynthesisd

Turns text into speech for apps and macOS features, loading the voices that speak it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | VoiceOver, Siri, Read & Speak (Accessibility settings, called Spoken Content in earlier versions), Apps that speak through NSSpeechSynthesizer |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about com.apple.speech.speechsynthesisd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.speech.speechsynthesisd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.speech.speechsynthesisd%3A%20&process=com.apple.speech.speechsynthesisd) |

## What it does

Apple's man page calls it the centralized text-to-speech process. On macOS 27.3 it has two launchd agents, arm64 and x86\_64, both run as the logged-in user, and its entitlements turn off library validation, so it can load add-on synthesizers that Apple did not sign.

**History.** Rogue Amoeba reports that this process played all text-to-speech audio on macOS 12 and earlier. On macOS 13 the app itself played it, and on macOS 14 some apps used their own process and others a system process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Frameworks/SpeechSynthesis.framework/Resources/com.apple.speech.speechsynthesisd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

- Apps using the Carbon speech API or NSSpeechSynthesizer would probably lose speech. (inferred)
- Speech from VoiceOver, Siri and built-in features could fail; the man page lists them as major clients. (inferred)

**Supported way to turn it off.** No single switch is known. Set each spoken feature in System Settings \> Accessibility \> Read & Speak, and turn VoiceOver on or off with Command-F5.

## Why it gets busy

- An app or a macOS feature asks it to speak text. It handles requests from several clients. (documented)

## What you can do

- If the Mac speaks unexpectedly, VoiceOver may be on; press Command-F5 to turn it off. **Risk:** People who depend on VoiceOver lose spoken access until it is back on. ([documented](https://support.apple.com/en-gb/guide/mac-help/spch638/mac))

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.
- **Mach services:** `com.apple.speech.speechsynthesisd.arm64`, `com.apple.speech.speechsynthesisd.x86_64`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.coreaudio.allow-au-extensions-daemon`, `com.apple.private.coreaudio.allow-ausp`, `com.apple.private.coreaudio.allow-component-manager-audiounits`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.proactive.eventtracker`, `com.apple.security.cs.disable-library-validation`, `com.apple.trial.client`

</details>

## Files

- `/System/Library/Speech/`: Apple's synthesizer bundles (Synthesizers) and voices (Voices), per the man page.
- `/Library/Speech/`: Synthesizers and voices for all users, loaded by the process.
- `~/Library/Speech/Voices/`: One user's voices.

## launchd jobs

- `com.apple.speech.speechsynthesisd.arm64` (agent), session: LoginWindow, Background: `/System/Library/LaunchAgents/com.apple.speech.speechsynthesisd.arm64.plist`
- `com.apple.speech.speechsynthesisd.x86_64` (agent), session: LoginWindow, Background: `/System/Library/LaunchAgents/com.apple.speech.speechsynthesisd.x86_64.plist`

## Security history

- [CVE-2017-2534](https://support.apple.com/103450), fixed in macOS Sierra 10.12.5: An application may be able to escape its sandbox. Zero Day Initiative ties this CVE to speechsynthesisd. Apple names the component Speech Framework, not this process.
- [CVE-2017-6977](https://support.apple.com/103450), fixed in macOS Sierra 10.12.5: An application may be able to escape its sandbox. Zero Day Initiative ties this CVE to speechsynthesisd. Apple names the component Speech Framework, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [(Pwn2Own) Apple macOS speechsynthesisd Unsigned Dylib Loading Privilege Escalation Vulnerability](https://zerodayinitiative.com/advisories/ZDI-17-347) (Zero Day Initiative, 2017-05-15): Explains this service's 2017 library loading flaw, with disclosure timeline and credits.
2. [Working with audio from special and hidden sources](https://rogueamoeba.com/support/knowledgebase/?showArticle=LB2HiddenSources) (Rogue Amoeba Support): Lists which processes play spoken audio on each macOS version up to 15, for audio capture.

## Not known yet

- How to tell normal work from a problem
- What it connects to

## Discuss com.apple.speech.speechsynthesisd

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.speech.speechsynthesisd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.speech.speechsynthesisd%3A%20&process=com.apple.speech.speechsynthesisd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.speech.speechsynthesisd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.speech.speechsynthesisd.md)
