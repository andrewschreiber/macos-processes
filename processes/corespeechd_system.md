---
name: "corespeechd_system"
summary: "System-level daemon of Apple's private CoreSpeech framework, reported to capture Dictation audio and listen for the Siri trigger phrase."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreSpeech.framework/corespeechd_system"
kind: daemon
launchd_labels: ["com.apple.corespeechd_system"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corespeechd\_system

System-level daemon of Apple's private CoreSpeech framework, reported to capture Dictation audio and listen for the Siri trigger phrase.

macOS 15, 26, 27 · Macs and VMs · daemon, runs as \_corespeechd

[Web page with charts](https://usesour.com/docs/macos/corespeechd_system)

## Why it gets busy

- Dictation in any app: a developer saw microphone input start on macOS 27 while dictating, but the report names corespeechd, not this process. ([github.com](https://github.com/fastrepl/anarlog/pull/8811), reported)
- Sound on the built-in speakers while Siri listens for its trigger. The report is about corespeechd, which held a microphone stream. ([github.com](https://github.com/donethatai/donethat-electron/pull/18), reported)

**Normal or not?** It is normal for it to be present all the time, because its launchd job starts at load and is kept alive. Developers report that the CoreSpeech daemons can show microphone input in the background without a call.

## What you can do

- If you do not use voice activation, turn off voice listening in System Settings \> Siri \> Requests. **Risk:** Siri ignores your voice trigger; its icon and keyboard shortcut still work. No source confirms that this process then exits or uses less. ([support.apple.com](https://support.apple.com/guide/mac-help/mchl3fd7fc15), inferred)

## Is corespeechd\_system a virus?

The genuine corespeechd\_system is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.corespeechd_system"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSpeech.framework/corespeechd_system`.

## Can I disable corespeechd\_system?

- Probably Siri voice activation and some Dictation audio capture. The effect of stopping only this process, and not corespeechd, is not documented. ([github.com](https://github.com/fastrepl/anarlog/pull/8811), inferred)

**Supported way to turn it off.** System Settings \> Siri \> Requests: turning off voice listening stops the \\"Siri\\" or \\"Hey Siri\\" trigger, but is not documented to stop the process.

**`launchctl disable`** (`com.apple.corespeechd_system`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does corespeechd\_system do?

It runs as the \_corespeechd account; a developer who inspected macOS 27.2.1 describes it as the counterpart of corespeechd, which runs in the user session. Its entitlements cover Siri, Dictation, audio recording and the Neural Engine, but Apple has no man page for it, and how the two processes split the work is not documented.

**Starts.** Kept running by launchd.

**Connected with.** Siri, Voice activation with "Siri" or "Hey Siri", Dictation.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, camera, `kTCCServiceHomeKit`, microphone, `kTCCServiceWillow`.
- **Entitlements:** 168, among them private user data (5), protected system storage (3), credentials and keys (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.corespeech_launchagent.xpc`.

<details><summary>All 168 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit`
- `com.apple.private.healthkit.medicaliddata`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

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
- `com.apple.CompanionLink`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.account.AppleAccount`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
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
- `com.apple.assistant.server_speech_recognizer_service`
- `com.apple.assistant.settings`
- `com.apple.assistant.settings.remora`
- `com.apple.audio.isolated.historicalaudio.client.service`
- `com.apple.authkit.client.private`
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
- `com.apple.developer.homekit`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboard.launchapplications`
- `com.apple.homepodaccessorysettings.client`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextTool`
- `com.apple.intelligenceplatform.View`
- `com.apple.locationd.activity`
- `com.apple.managedconfiguration.profiled.profile-list-read`
- `com.apple.mkb.usersession.info`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.polaris.client`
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
- `com.apple.private.audio.suppress-mic-indicator`
- `com.apple.private.avfoundation.capture.nonstandard-client.allow`
- `com.apple.private.avfoundation.capture.nonstandard-client.allowed-media-types`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.bmk.allow`
- `com.apple.private.coreaudio.borrowaudioapplication.allow`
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
- `com.apple.private.followup`
- `com.apple.private.homehubd`
- `com.apple.private.homekit`
- `com.apple.private.homekit.allow-access-without-prompting`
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
- `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`
- `com.apple.private.mediaexperience.preferredminimummicrophoneindicatorlightontime.allow`
- `com.apple.private.mediaexperience.useindependentinputaudioresourcesession`
- `com.apple.private.mediaexperience.usesecuresession`
- `com.apple.private.mediasafetynet.exception.announcemessage`
- `com.apple.private.mobiletimerd`
- `com.apple.private.perceptiond.client`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.siri.activation`
- `com.apple.private.siri.invoke`
- `com.apple.private.sleepd`
- `com.apple.private.speech-framework.server`
- `com.apple.private.speech-model-training`
- `com.apple.private.userprofiles.read-write`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.assertions.appshack`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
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
- `com.apple.systemstatus.domains`
- `com.apple.systemstatus.publisher.domains`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.trial.status.namespace-name.allow`
- `com.apple.uservault`
- `com.apple.voicetrigger.voicetriggerservice`
- `platform-application`

</details>

## Management profile keys

- `allowAssistant (com.apple.applicationaccess)`: If false, disables Siri. macOS 14.0 and later, deprecated in 26.4 in favor of com.apple.configuration.siri.settings. Not documented to stop this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowDictation (com.apple.applicationaccess)`: If false, disallows dictation. macOS 10.13 and later, deprecated in 26.4 in favor of com.apple.configuration.keyboard.settings. Not documented to stop this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.corespeechd_system` (daemon): `/System/Library/LaunchDaemons/com.apple.corespeechd.system.plist`

## Security history

- [CVE-2026-145439](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to bypass Privacy preferences. Apple names the component CoreSpeech, not this process.

## Discussion elsewhere

1. [fix(desktop-gpui): never treat Apple's speech daemons as meetings](https://github.com/fastrepl/anarlog/pull/8811) (GitHub, 2026-12-13): Names both CoreSpeech daemons and shows why meeting detectors mistake their microphone use for a call.
2. [Ignore Apple daemons with empty bundle IDs in mic detection; detect Safari calls](https://github.com/donethatai/donethat-electron/pull/18) (GitHub, 2026-11-03): After corespeechd crashed and relaunched, CoreAudio reported an empty bundle ID for it.

## What is missing

What it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about corespeechd\_system](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corespeechd_system%3A%20&process=corespeechd_system) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corespeechd_system%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
