---
name: "corespeechd"
summary: "Listens on the microphone for \"Siri\" or \"Hey Siri\", checks whether it was really spoken, and handles its voice training."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreSpeech.framework/corespeechd"
kind: agent
launchd_labels: ["com.apple.corespeechd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corespeechd

Listens on the microphone for "Siri" or "Hey Siri", checks whether it was really spoken, and handles its voice training.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/corespeechd)

## Why is corespeechd using so much CPU?

- Recording the Siri wake phrases may add work. macOS 27.3.1 logs show training and trigger checks overlapping, but no CPU figures. ([developer.apple.com](https://developer.apple.com/forums/tags/apple-intelligence), reported)
- Another audio app is open. On macOS 26.4 a user saw CPU use while the Godot editor ran, ending when it quit; a second user did not. ([github.com](https://github.com/godotengine/godot/issues/118375), reported)
- Repeated CPU peaks on a Mac mini in 2019 stopped after Siri was turned on, its shortcut set to Off, and Siri turned off. The cause was not found. ([ursecta.com](https://www.ursecta.com/2019/01/19/mac-mini-sucks-power/), reported)

## What you can do

- If you do not use voice activation, open System Settings \> Siri and under Requests choose the keyboard shortcut instead of a spoken phrase. **Risk:** Siri ignores its spoken phrase. The process may still run, because launchd keeps it alive. ([support.apple.com](https://support.apple.com/en-ae/guide/mac-help/mchl3fd7fc15/mac), inferred)
- If it uses CPU while Siri is off, turn Siri on, set its keyboard shortcut to Off, then turn Siri off. Three users reported in 2019 that this ended the load. **Risk:** Siri is briefly on and its shortcut setting changes. The reports are old and unexplained, and another user said disabling Siri did not help. ([ursecta.com](https://www.ursecta.com/2019/01/19/mac-mini-sucks-power/), reported)
- Quit audio apps one at a time and watch whether its CPU use falls. One user saw the load stop this way. **Risk:** Unsaved work can be lost. This may find a trigger but does not fix the cause. ([github.com](https://github.com/godotengine/godot/issues/118375), inferred)

## Is corespeechd a virus?

The genuine corespeechd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corespeechd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSpeech.framework/corespeechd`.

## Can I disable corespeechd?

- Probably starting Siri by voice. ([developer.apple.com](https://developer.apple.com/forums/tags/apple-intelligence), inferred)
- Probably Siri voice training. ([developer.apple.com](https://developer.apple.com/forums/tags/apple-intelligence), inferred)
- Possibly Dictation. The process has the entitlements, but no source found confirms the effect. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. To stop only the spoken phrase, change Requests there.

## What does corespeechd do?

It runs as a per-user agent that starts at login and that launchd keeps alive. Its launchd services cover voice trigger, voice profiles, end-of-speech detection and Siri's attending state. Logs that a user posted from macOS 27.3.1 show it scoring a possible trigger in a second pass and pausing or resuming listening around Siri requests. Its entitlements also cover dictation, but no Apple page found describes its exact part in that.

**Starts.** Kept running by launchd.

**Connected with.** Siri, "Siri" or "Hey Siri" voice activation, Siri voice training, Dictation (probably, from its entitlements).

**History.** The first macOS version with it is not known yet. User reports go back to at least January 2019.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.28 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, camera, microphone.
- **Entitlements:** 147, among them private user data (4), protected system storage (3), credentials and keys (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** 15, for example `com.apple.corespeech.audioinjection.xpc`, `com.apple.corespeech.corespeechd.activation.xpc`, `com.apple.corespeech.corespeechd.attending.service`.
- **Network:** Users have reported large outgoing data, in one case with Ask Siri off and no microphone connected. No Apple explanation was found, and destination and purpose are not confirmed.

<details><summary>All 147 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit`
- `com.apple.private.healthkit.medicaliddata`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.CoreSpeech`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.hid.system.user-access-fast-path`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.darkwake-control`
- `com.apple.private.kernel.global-proc-info`
- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `application-identifier`
- `com.apple.AudioAccessoryServices`
- `com.apple.AudioAccessorySystemStateService`
- `com.apple.airplay.carplayavvc`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.assistant.analytics`
- `com.apple.assistant.client`
- `com.apple.assistant.dictation`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.assistant.domain.audio.level.client.provider`
- `com.apple.assistant.domain.preferences.notifier`
- `com.apple.assistant.domain.status.access`
- `com.apple.assistant.domain.system.settings.access`
- `com.apple.assistant.domain.validation.client`
- `com.apple.assistant.multiuser.service`
- `com.apple.assistant.settings`
- `com.apple.assistant.settings.remora`
- `com.apple.audio.isolated.historicalaudio.client.service`
- `com.apple.avfoundation.allow-identifying-output-device-details`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.doap`
- `com.apple.bluetooth.system`
- `com.apple.callkit`
- `com.apple.coreaudio.CanRecordPastData`
- `com.apple.coreaudio.CanRecordWithoutSessionActivation`
- `com.apple.coreaudio.CanTapTelephony`
- `com.apple.coreaudio.app-tap`
- `com.apple.coreaudio.i-am-siri`
- `com.apple.coreaudio.private.SystemWideTap`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.corespeech.cat.xpc`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboard.launchapplications`
- `com.apple.homepodaccessorysettings.client`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextTool`
- `com.apple.intelligenceplatform.View`
- `com.apple.locationd.activity`
- `com.apple.managedconfiguration.profiled.profile-list-read`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.private.CacheDelete`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.fides.asr`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.fides.borealis`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.fides.phs`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.siri.speech-dictation-personalization`
- `com.apple.private.ShazamKit`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.attentionawareness`
- `com.apple.private.attentionawareness.samplewhileabsent`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.audio.dark-wake-audio`
- `com.apple.private.audio.hal.aop-audio.user-access`
- `com.apple.private.audio.interprocess-tap`
- `com.apple.private.audio.notification-wake-audio`
- `com.apple.private.audio.self-manages-sensor`
- `com.apple.private.audio.suppress-mic-indicator`
- `com.apple.private.avfoundation.capture.nonstandard-client.allow`
- `com.apple.private.avfoundation.capture.nonstandard-client.allowed-media-types`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.bmk.allow`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.coreaudio.mxsessionPropertyPipe`
- `com.apple.private.coreaudio.viewInterruptorName.allow`
- `com.apple.private.corespeech.xpc.remote`
- `com.apple.private.corespeech_launchagent.xpc`
- `com.apple.private.corespeechd.activation`
- `com.apple.private.csddaemon`
- `com.apple.private.exclaves.conclave-host`
- `com.apple.private.familycircle`
- `com.apple.private.feedbacklogger`
- `com.apple.private.homehubd`
- `com.apple.private.homekit.siri-audio-connection`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.isolated.audio.coreaudioclient`
- `com.apple.private.isolated.audio.coreaudioclient.historicalaudio`
- `com.apple.private.isolated.audio.coreaudioclient.shareddsp`
- `com.apple.private.mediaexperience.allowrecordingduringcall`
- `com.apple.private.mediaexperience.isusingbuiltinmicforrecording.allow`
- `com.apple.private.mediaexperience.microphoneattribution.allow`
- `com.apple.private.mediaexperience.preferredminimummicrophoneindicatorlightontime.allow`
- `com.apple.private.mediaexperience.usesecuresession`
- `com.apple.private.mediasafetynet.exception.announcemessage`
- `com.apple.private.mobiletimerd`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.siri.activation`
- `com.apple.private.siri.invoke`
- `com.apple.private.speech-framework.server`
- `com.apple.private.speech-model-training`
- `com.apple.private.userprofiles.read-write`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.assertions.appshack`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.ts.ane-client`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.opengl-or-metal`
- `com.apple.security.ts.play-audio`
- `com.apple.security.ts.play-media`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.read-any-bundle`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.sensorkit.writer.allow`
- `com.apple.siri.activation`
- `com.apple.siri.deviceselection.allow`
- `com.apple.siri.embeddedspeech`
- `com.apple.siri.external_request`
- `com.apple.system-task-ports.name.safe`
- `com.apple.systemstatus.activityattribution`
- `com.apple.systemstatus.publisher.domains`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.trial.status.namespace-name.allow`
- `com.apple.uservault`
- `com.apple.voicetrigger.voicetriggerservice`
- `platform-application`

</details>

## Management profile keys

- `com.apple.configuration.siri.settings: Enabled`: If false, disables Siri. Declarative management configuration, listed for macOS 26.4 and later. ([source](https://github.com/apple/device-management/blob/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.applicationaccess: allowAssistant`: If false, disables Siri. Available from macOS 14.0, deprecated in 26.4 in favor of the Siri settings configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.corespeechd` (agent): `/System/Library/LaunchAgents/com.apple.corespeechd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [FB26117356: Siri triggers itself during "Siri" wake-word enrollment (satBeingTrained = 0) and renders corrupted compact UI](https://developer.apple.com/forums/thread/867003) (Apple Developer Forums, 2026-12-25): Unified log excerpts that show how the process handles voice training and trigger checks on macOS 27.3.1.
2. [High CPU usage due to coreaudiod and corespeechd processes on macOS](https://github.com/godotengine/godot/issues/118375) (GitHub, 2026-04-10): A recent case of CPU use following an open app, which a second user could not reproduce.
3. [Mac mini sucks (power)](https://www.ursecta.com/2019/01/19/mac-mini-sucks-power/) (ursecta.com, 2019-01-19): Power measurements of the CPU peaks, and a Siri on and off workaround that a commenter confirmed.
4. [corespeechd is sending a massive amount to data to Internet. Why?](https://web.archive.org/web/20261116184158/https://discussions.apple.com/thread/8643914) (Apple Community, archived copy): Long user thread on unexplained network traffic, with mixed results from Siri settings changes.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about corespeechd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corespeechd%3A%20&process=corespeechd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corespeechd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
