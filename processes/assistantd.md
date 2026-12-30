---
name: "assistantd"
summary: "The background daemon that enables Siri features for the logged-in user."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/Support/assistantd"
kind: agent
launchd_labels: ["com.apple.assistantd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# assistantd

The background daemon that enables Siri features for the logged-in user.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/assistantd)

## Why is assistantd using so much CPU?

- Bursts of high CPU use, seen by one Apple Community user without using Siri or Dictation. No cause was confirmed. ([discussions.apple.com](https://web.archive.org/web/20261116204121/https://discussions.apple.com/thread/252397821), reported, not rechecked)
- Intermittent memory use and battery drain on macOS 26, reported by one Apple Community user. No cause was confirmed. ([origin-discussions2-us-dr-prz.apple.com](https://web.archive.org/web/20261118025909/https://discussions.apple.com/thread/256172650), reported, not rechecked)

**Normal or not?** It should not spike CPU use, How-To Geek wrote in 2018. It can remain after Siri is turned off, according to a guide tested up to macOS 15.3.2.

## What you can do

- If high CPU use continues, consider turning off Siri, which the guide says should help. **Risk:** You lose Siri. ([howtogeek.com](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/), reported)

## Is assistantd a virus?

The genuine assistantd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.assistantd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/Support/assistantd`.

## Can I disable assistantd?

- Siri features. (inferred)
- Probably Dictation, because it registers com.apple.assistant.dictation. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri

## What does assistantd do?

This launchd agent in Apple's private AssistantServices framework registers Mach services for Siri clients, dictation, settings, sync and analytics. Its entitlements also cover HomeKit, push notifications, iCloud and Apple's generative experiences services.

**Starts.** On demand.

**Connected with.** Siri, Dictation.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.95 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, `kTCCServiceLiverpool`, media library, microphone, `kTCCServiceMotion`, photos, reminders, `kTCCServiceWillow`.
- **Entitlements:** 215, among them private user data (6), protected system storage (10), credentials and keys (2), kernel and hardware (5), Network and iCloud (22). They show what it may do, not what it does.
- **Mach services:** 31, for example `com.apple.aps.assistantd.fmip`, `com.apple.assistant.analytics`, `com.apple.assistant.analytics-observation`.
- **Network:** Siri needs an internet connection. In 2025 tests on macOS Sequoia, Lumia Security saw Siri requests go to guzzoni.apple.com (dictation) and a smoot.apple.com host (Siri search). It did not map each connection to a process.

<details><summary>All 215 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.HomeKit`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.SiriReferenceResolution`
- `com.apple.private.security.storage.SiriSELF`
- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.private.security.storage.triald`
- `com.apple.rootless.storage.CoreSpeech`
- `com.apple.rootless.storage.shortcuts`

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.camera.iokit-user-access`
- `com.apple.private.hid.client.service-protected`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.iokit-user-client-class`
- `iokit-open-user-client`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.developer.networking.multipath_extended`
- `com.apple.icloud.fmfd.access`
- `com.apple.networkd.set_account_identifier`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.device-configuration.effective-configuration-ids.read`
- `com.apple.private.ids.link-preferences`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.nearby`
- `com.apple.private.ids.self-session`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.networkserviceproxy`
- `com.apple.security.network.client`

**Other**

- `abs-client`
- `com.apple.AudioAccessoryServices`
- `com.apple.AudioAccessorySystemStateService`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.NanoTimeKit.alarmclient`
- `com.apple.NanoTimeKit.timerclient`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.account.dca.fullaccess`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.aned.private.allow`
- `com.apple.application-identifier`
- `com.apple.assistant.cdm.client`
- `com.apple.authkit.client.internal`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.bulletinboard.observer`
- `com.apple.coreaudio.allow-opus-codec`
- `com.apple.coreaudio.allow-speex-codec`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.coreduetd.allow`
- `com.apple.corespeech.corespeechd.attending.service`
- `com.apple.corespeech.xpc`
- `com.apple.developer.group-session`
- `com.apple.developer.homekit`
- `com.apple.eligibilityd`
- `com.apple.fileprovider.fetch-url`
- `com.apple.frontboard.launchapplications`
- `com.apple.generativeexperiences.agentSessionStore`
- `com.apple.generativeexperiences.availability.internal`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.geoservices.navigation_info`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.orchestrator`
- `com.apple.intelligenceflow.orchestrator.features`
- `com.apple.intelligenceflow.querydecoration`
- `com.apple.intelligenceflow.toolbox`
- `com.apple.intelligenceflow.transcript-entity-querying`
- `com.apple.intelligenceflow.transcript-entity-querying.query-all-groups`
- `com.apple.intelligenceflow.uiContext`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.Knosis`
- `com.apple.intelligenceplatform.View`
- `com.apple.intents.extension.discovery`
- `com.apple.itunescloudd.private`
- `com.apple.itunesstored.private`
- `com.apple.linkd.registry`
- `com.apple.locationd.activity`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.usage_oracle`
- `com.apple.mediaremote.device-info`
- `com.apple.mediaremote.remote-control-discovery`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.pegasus.context`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.fides.borealis`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.accounts.bundleidspoofing`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.appintents.trusted-entity-identifier`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.applemediaservices`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assistant.analytics`
- `com.apple.private.assistant.contextprovider`
- `com.apple.private.assistant_service`
- `com.apple.private.audio.notification-wake-audio`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.sync`
- `com.apple.private.biome.writer`
- `com.apple.private.contextkit.request-external-content`
- `com.apple.private.copresence.system-activities`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.coreaudio.viewInterruptorName.allow`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespeech.corespeechd.attending.service`
- `com.apple.private.corespeech.corespeechd.voiceid.xpc`
- `com.apple.private.corespeech.corespeechd.xpc`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.corespeech.xpc.remote`
- `com.apple.private.corespeechd.activation`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corewifi`
- `com.apple.private.corewifi.readonly`
- `com.apple.private.darwin-notification.restrict-post.assistant.speech-request`
- `com.apple.private.domain-extension`
- `com.apple.private.e5rt.sharing-e5-bundles-allowed`
- `com.apple.private.eligibilityd.setInput`
- `com.apple.private.familycircle`
- `com.apple.private.feedbacklogger`
- `com.apple.private.homekit`
- `com.apple.private.homekit.assistant-identifiers`
- `com.apple.private.homekit.home-location`
- `com.apple.private.homekit.location`
- `com.apple.private.homekit.siri-audio-connection`
- `com.apple.private.intelligenceflow.group-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.itunescloud.ICUserStateCenter.siri`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.mitigationasset.xpc.service`
- `com.apple.private.power.notifications`
- `com.apple.private.rtcreportingd`
- `com.apple.private.security.no-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.siri-morphunassetsupdaterd`
- `com.apple.private.siri.acousticsignature`
- `com.apple.private.siri.activation`
- `com.apple.private.siri.analyzer`
- `com.apple.private.siri.client_lite`
- `com.apple.private.siri.invoke`
- `com.apple.private.siri.media-indexer`
- `com.apple.private.siri.sync_deep_verification`
- `com.apple.private.siri.task.client`
- `com.apple.private.sirittsservice.impersonate-clients`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.tipsd.assistant`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`
- `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`
- `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`
- `com.apple.proactive.eventtracker`
- `com.apple.rapport.siri`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-groups`
- `com.apple.security.automation.apple-events`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.hardened-process.checked-allocations.soft-mode`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.ts.tmpdir`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.siri.analytics.assistant`
- `com.apple.siri.deviceselection.allow`
- `com.apple.siri.embeddedspeech`
- `com.apple.siri.execution_service`
- `com.apple.siri.external_request`
- `com.apple.siri.flow-extension-discovery`
- `com.apple.siri.location`
- `com.apple.siri.scda`
- `com.apple.siri.shared_flow_plugin_service`
- `com.apple.siri.vocabulary.admin`
- `com.apple.siriknowledged`
- `com.apple.sirisuggestions.allow`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.trial.status.deployment-environment.allow`
- `com.apple.trial.status.namespace-name.allow`
- `com.apple.wifi.manager-access`
- `fairplay-client`

</details>

## Files

- `~/Library/Assistant/`: Per-user folder. Its files are created or changed when Siri or assistantd becomes active, according to one guide. ([source](https://term7.info/kill-siri/))
- `~/Library/Assistant/SiriVocabulary`: Siri vocabulary data. The same guide says System Integrity Protection guards this folder. ([source](https://term7.info/kill-siri/))

## Management profile keys

- `com.apple.configuration.siri.settings: Enabled`: Declarative setting that disables Siri if false. Available from macOS 26.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.applicationaccess: allowAssistant`: Disables Siri if false. Available from macOS 14, deprecated in 26.4 in favor of the declarative setting. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `com.apple.applicationaccess: forceOnDeviceOnlyDictation`: Disables connections to Siri servers for dictation if true. Available from macOS 14, deprecated in 26.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.assistantd` (agent): `/System/Library/LaunchAgents/com.apple.assistantd.plist`

## Security history

- [CVE-2025-43514](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access protected user data. Apple names the component Siri, not this process.
- [CVE-2025-24248](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to enumerate devices that have signed into the user's Apple Account. Apple names the component Siri, not this process.
- [CVE-2025-24205](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to access user-sensitive data. Apple names the component Siri, not this process.

## Discussion elsewhere

1. [Keep assistantd enabled: without it the simulator's Spotlight app leaks memory without bound](https://github.com/MobAI-App/simslim/pull/59) (GitHub, 2026-10-09): Shows a side effect of disabling assistantd in the iOS 26.4 simulator, not in macOS itself.
2. [AppleStorm: Unmasking the Privacy Risks of Apple Intelligence](https://www.lumia.security/blog/applestorm) (Lumia Security, 2025-08-08): Analyzes Siri traffic to Apple's servers and includes Apple's response.
3. [Kill Siri](https://term7.info/kill-siri/) (term7.info, 2022-12-13): Details Siri processes and files after Siri is off. The page warns that some steps weaken system security.
4. [What Are assistant\_service and assistantd, and Why Are They Running on my Mac?](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/) (How-To Geek, 2018-06-07): Short explainer that includes reports of prompts for access to Contacts.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about assistantd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assistantd%3A%20&process=assistantd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assistantd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
