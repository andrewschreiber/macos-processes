---
name: "intelligenceflowd"
summary: "Manages sessions and state between apps and Apple's intelligence services; one macOS 27 beta analysis found it runs new Siri's planning loop."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/IntelligenceFlowRuntime.framework/Versions/A/intelligenceflowd"
kind: agent
launchd_labels: ["com.apple.intelligenceflowd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# intelligenceflowd

Manages sessions and state between apps and Apple's intelligence services; one macOS 27 beta analysis found it runs new Siri's planning loop.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/intelligenceflowd)

## Why it gets busy

- Probably a Siri AI request, which can take several planning turns and tool calls. ([petegoldsmith.com](https://petegoldsmith.com/blog/2026-06-12-siri-on-macos-golden-gate/), inferred)

**Normal or not?** One user saw repeated "Operation not permitted" logs and a high restart count while Siri was failing, but did not find it to be the cause, so these messages alone do not prove a fault.

## What you can do

- If the trouble started with Siri AI, turn Siri off and on again in System Settings \> Siri, then select Use Siri Classic. No source confirms that this quiets the process. **Risk:** No Siri AI until you switch back. ([support.apple.com](https://support.apple.com/en-gb/guide/mac-help/mchlb2e44f94/mac), inferred)

## Is intelligenceflowd a virus?

The genuine intelligenceflowd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligenceflow.intelligenceflowd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligenceFlowRuntime.framework/Versions/A/intelligenceflowd`.

## Can I disable intelligenceflowd?

- Probably Siri AI requests. ([petegoldsmith.com](https://petegoldsmith.com/blog/2026-06-12-siri-on-macos-golden-gate/), inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. No source confirms that this stops the process.

## What does intelligenceflowd do?

A launchd agent running as the logged-in user, it plans requests and picks tools between assistantd, which brokers the Siri session, and siriappintentsd, which carries out app actions, per a macOS 27 beta analysis that also saw it connect to intelligencecontextd for on-screen and personal context. Its entitlements cover Contacts, HealthKit, HomeKit, calls and location history, so broad access to personal data is by design.

**Starts.** On demand.

**Connected with.** Siri AI, Apple Intelligence, App actions through Siri (App Intents).

**History.** The man page is dated June 10, 2024. One analyst reports stubs for it in the macOS 26.5 SDK and saw it running Siri's planning loop in a macOS 27 beta in June 2026.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0.11 s in 30 minutes, 1.24 s in the first hour after startup |
| Wakeups, idle desktop | 100 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos, screen recording.
- **Entitlements:** 208, among them private user data (13), protected system storage (11), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.intelligenceflow.activation.prewarm`, `com.apple.intelligenceflow.imageretrieval`, `com.apple.intelligenceflow.internal`.
- **Network:** It has the entitlement for outgoing connections, but no source we read lists its servers.

<details><summary>All 208 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.contacts`
- `com.apple.private.healthkit`
- `com.apple.private.healthkit.medicaliddata`
- `com.apple.private.photos.service.multilibrary`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`
- `com.apple.security.ts.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.DuetExpertCenter`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.SiriFeatureStore`
- `com.apple.private.security.storage.SiriReferenceResolution`
- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.private.security.storage.Spotlight`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.proactivepredictions`
- `com.apple.rootless.storage.shortcuts`

**Network and iCloud**

- `Outgoing Network Connections`
- `com.apple.developer.networking.multicast`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.ids.agent.GroupRestricted`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.network.system-token-fetch`
- `com.apple.security.network.client`
- `com.apple.security.network.server`
- `com.apple.symptoms.NetworkDiagnostics`

**Other**

- `application-identifier`
- `com.apple.Archetype.personalContext`
- `com.apple.CommCenter.fine-grained`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.CoreRoutine.Visit`
- `com.apple.NPKCompanionAgent.client`
- `com.apple.Pasteboard.background-access`
- `com.apple.QuartzCore.global-capture`
- `com.apple.account.dca.fullaccess`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.announced.client`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.guard.access`
- `com.apple.appprotectiond.read.access`
- `com.apple.arkit.camera-access-private-formats.allow`
- `com.apple.assistant.cdm.client`
- `com.apple.assistant.client`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allow-identifying-output-device-details`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.system`
- `com.apple.callkit`
- `com.apple.campo.companion-activation-booster`
- `com.apple.cards.all-access`
- `com.apple.chronoservices`
- `com.apple.coreaudio.allow-opus-codec`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.corespotlight.privateindex.unsandboxed`
- `com.apple.corespotlight.search.allowed.bundleIDs`
- `com.apple.developer.arkit.main-camera-access.allow`
- `com.apple.developer.healthkit`
- `com.apple.developer.homekit`
- `com.apple.developer.homekit.background-mode`
- `com.apple.developer.siri`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.filederivatives.derive`
- `com.apple.fileprovider.acl-write`
- `com.apple.fileprovider.enumerate`
- `com.apple.fileprovider.fetch-url`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.generativeexperiences.ExternalPartnerCredentialStorage`
- `com.apple.generativeexperiences.ExternalProviderService`
- `com.apple.generativeexperiences.agentMediaStore`
- `com.apple.generativeexperiences.agentSessionStore`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.generativeexperiences.generativeexperiencessession`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextTool`
- `com.apple.intelligenceflow.imageretrieval`
- `com.apple.intelligenceflow.orchestrator`
- `com.apple.intelligenceflow.orchestrator.features`
- `com.apple.intelligenceflow.querydecoration`
- `com.apple.intelligenceflow.uiContext`
- `com.apple.intelligenceplatform.View`
- `com.apple.intelligentrouting.recommendationservice`
- `com.apple.intents.extension.discovery`
- `com.apple.intents.uiextension.discovery`
- `com.apple.itunescloudd.private`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.place_inference`
- `com.apple.locationd.usage_oracle`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.mediaanalysisd.client`
- `com.apple.mediaremote.send-commands`
- `com.apple.mediasetupd.client`
- `com.apple.mobilemail.mailservices`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.passd.library`
- `com.apple.passd.payment`
- `com.apple.payment.all-access`
- `com.apple.pegasus.context`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.appintents.live-entities.read`
- `com.apple.private.appintents.trusted-entity-identifier`
- `com.apple.private.applemediaservices`
- `com.apple.private.application-service-browse`
- `com.apple.private.arkit.authorization`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assistant.audio-session-event`
- `com.apple.private.assistant.flow_service`
- `com.apple.private.attentionawareness`
- `com.apple.private.attentionawareness.poll`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.writer`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespeech.corespeechd.attending.service`
- `com.apple.private.corespeech.corespeechd.xpc`
- `com.apple.private.corespotlight.allownotifications`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corewifi`
- `com.apple.private.email`
- `com.apple.private.familycircle`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.homekit`
- `com.apple.private.homekit.allow-secure-access`
- `com.apple.private.homekit.home-location`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.intelligenceflow.FileAccessService.XPC`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.mediaexperience.systemcontroller.allowappstoinitiateplayback`
- `com.apple.private.osanalytics.write-logs.allow`
- `com.apple.private.photoanalysisd.access`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.searchtoold.search`
- `com.apple.private.security.arkit`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.shazamkit.allow-external-audio-recording`
- `com.apple.private.shazamkit.allow-internal-audio-recording`
- `com.apple.private.shazamkit.allow-remote-recognition`
- `com.apple.private.shazamkit.allow-signature-generation`
- `com.apple.private.siri.localspeechrecognitionbridge.xpc`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.tipsd.assistant`
- `com.apple.private.userprofiles.read-write`
- `com.apple.proactive.AppPrediction.predictions`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.Location.readOnly`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`
- `com.apple.proactive.eventtracker`
- `com.apple.proactive.sports.xpc`
- `com.apple.roya.capture`
- `com.apple.runningboard.assertions.fuseboard`
- `com.apple.runningboard.assertions.shortcuts`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-groups`
- `com.apple.security.system-groups`
- `com.apple.shortcuts.dialogpresentation`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.siri.device_resolution`
- `com.apple.siri.flowtools_xpc_service`
- `com.apple.siri.local-turn-status`
- `com.apple.siri.location`
- `com.apple.siri.orchestration.sirix`
- `com.apple.siriknowledged.koa.donate.internal`
- `com.apple.sirittsd.can-dump-audio`
- `com.apple.spotlight.entitledattributes`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.spotlight.search`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.team6.buddy.peer.profile-read`
- `com.apple.toolkit.request-immediate-indexing.allow`
- `com.apple.trial.client`
- `platform-application`

</details>

## Files

- `group.com.apple.intelligenceflow`: Group container name, not a full path. A macOS 27 beta analysis found the ToolRetrieval tool search index and a sibling EnumRetrieval index here. ([source](https://petegoldsmith.com/blog/2026-06-12-siri-on-macos-golden-gate/))

## Management profile keys

- `allowAssistant (com.apple.applicationaccess)`: False disables Siri. For macOS 14.0 and later, deprecated in 26.4 in favor of com.apple.configuration.siri.settings. Apple does not say whether it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.intelligenceflowd` (agent): `/System/Library/LaunchAgents/com.apple.intelligenceflowd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [The new Siri is a tool-calling agent built on App Intents](https://petegoldsmith.com/blog/2026-06-12-siri-on-macos-golden-gate/) (petegoldsmith.com, 2026-06-12): Traces a Siri request through the three processes, with captured connections and strings from a beta build.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about intelligenceflowd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=intelligenceflowd%3A%20&process=intelligenceflowd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22intelligenceflowd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
