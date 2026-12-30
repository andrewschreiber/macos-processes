---
name: "localspeechrecognition"
summary: "Runs on-device speech-to-text for apps that use Apple's Speech framework, such as voice assistants, dictation tools and live transcription."
summary_basis: reported
path: "/System/Library/Frameworks/Speech.framework/Versions/A/XPCServices/localspeechrecognition.xpc/Contents/MacOS/localspeechrecognition"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# localspeechrecognition

Runs on-device speech-to-text for apps that use Apple's Speech framework, such as voice assistants, dictation tools and live transcription.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apps that transcribe speech with Apple's Speech framework, Third-party dictation and voice assistant apps, Live transcription in meeting apps, Speech Recognition in Privacy & Security settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about localspeechrecognition](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22localspeechrecognition%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=localspeechrecognition%3A%20&process=localspeechrecognition) |

## What it does

Developers report that each SFSpeechRecognizer in an app opens its own connection to this XPC service inside Speech.framework, and that macOS runs a separate instance per app. Its entitlements cover the Neural Engine and the system model catalog.

**History.** The name appears in an iOS 16.7.2 log posted in October 2023. Developers report that macOS 26 mishandles language reservations after this service exits, and that macOS 27 does not.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.localspeechrecognition"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Speech.framework/Versions/A/XPCServices/localspeechrecognition.xpc/Contents/MacOS/localspeechrecognition`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10.3 MB in 3 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.22 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 4 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Live transcription in an app may not start. One developer logged XPC error 4099 for a connection to this service, while the app's dictation still worked. ([reported](https://github.com/saurabhav88/EnviousWispr/issues/4937))
- On macOS 26, after the service exits, an app's language reservations can stay wrong until it is relaunched. One app then wrongly asked for a speech model download. ([reported](https://github.com/steerlabs/opensteer/pull/396))

**Supported way to turn it off.** System Settings \> Privacy & Security \> Speech Recognition controls access for each app. No single switch for this process is known.

## Why it gets busy

- An app uses speech recognition. In one report, the service still ran acoustic model inference on the Neural Engine hours after the app had moved on. ([reported](https://github.com/openclaw/openclaw/issues/133486))
- An app creates a new SFSpeechRecognizer for every session. One user on macOS 26.6.2 saw about 42 GB of memory and 1 to 1.8 CPU cores in use, but calls the cause inferred, not proven. ([reported](https://github.com/openclaw/openclaw/issues/133486))

**Normal or not?** In one report, instances serving other apps used 14 to 37 MB, while the faulty one grew to about 42 GB and kept working about 8 hours after the voice session ended, with no client attached. Heavy work long after speech use has stopped points to a problem.

## What you can do

- Turn off access for the app that uses speech recognition in System Settings \> Privacy & Security \> Speech Recognition. **Risk:** Voice features in that app stop until you restore access. It may not end an instance that is already stuck. ([inferred](https://support.apple.com/guide/mac-help/control-access-to-speech-recognition-on-mac-mchl48fbbd25/mac))
- If an instance keeps growing after speech use has ended, quit it in Activity Monitor. One user who killed it got about 40 GB back, and macOS restarted it on demand. **Risk:** May cut off a transcription in progress. On macOS 26, an app may need a relaunch. ([reported](https://github.com/openclaw/openclaw/issues/133486))
- Developers: reuse one SFSpeechRecognizer and replace it only when the language changes, as OpenClaw has done since September 2026. **Risk:** The project says this does not prove every cause of the memory growth is fixed. ([reported](https://github.com/openclaw/openclaw/pull/135401))
- Developers on macOS 26: check language readiness with SpeechTranscriber.installedLocales, not the reservation status, which can be wrong after this service exits. **Risk:** Needs an app code change. One project reports that it passed tests on macOS 26.6.2 and 27.0.1. ([reported](https://github.com/steerlabs/opensteer/pull/396))

## What it can reach

- **Entitlements:** 20, among them private user data (1), protected system storage (2), credentials and keys (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.SiriVocabulary`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.aned.private.ANEAccess.allow`, `com.apple.aned.private.processModelShare.allow`, `com.apple.application-identifier`, `com.apple.generativeexperiences.availabilityService`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.e5rt.sharing-e5-bundles-allowed`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.siri.analytics.assistant`, `com.apple.trial.client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix: decide Apple dictation readiness from installed locales](https://github.com/steerlabs/opensteer/pull/396) (GitHub (steerlabs), 2026-11-02): Explains what goes wrong in an app when the idle service is killed, with macOS 26 and 27 tests.
2. [macOS Talk Mode leaks localspeechrecognition: new SFSpeechRecognizer per session grows the service to 42 GB RSS](https://github.com/openclaw/openclaw/issues/133486) (GitHub (openclaw), 2026-08-30): Logs, timeline and process sample of a runaway instance. Closed as stale, not confirmed fixed.
3. [Live Preview shows no words for most macOS 26 users (session refuses to start)](https://github.com/saurabhav88/EnviousWispr/issues/4937) (GitHub (EnviousWispr), 2026-11-24): Shows the connection error and service launch times on an affected Mac.
4. [fix(live-preview): keep working when macOS 26 loses the language claim (\#4937)](https://github.com/saurabhav88/EnviousWispr/pull/4938) (GitHub (EnviousWispr), 2026-11-24): App-side fix: keep transcribing without a language claim after the service exits.
5. [Error throws while using the speech recognition service in my app](https://developer.apple.com/forums/thread/715516) (Apple Developer Forums, 2022-09): Apple engineer ties errors 1101 and 1107 to XPC trouble. An iOS log shows a memory limit kill.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss localspeechrecognition

Seen it use too much CPU, or know what is missing here? [Open an issue about localspeechrecognition](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=localspeechrecognition%3A%20&process=localspeechrecognition) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22localspeechrecognition%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/localspeechrecognition.md)
