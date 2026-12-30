---
name: "Siri AI"
summary: "Runs the Siri app, home of Siri AI conversations. Users report it also draws the Spotlight search window in macOS 27."
summary_basis: reported
path: "/System/Applications/Siri AI.app/Contents/MacOS/Siri AI"
kind: agent
launchd_labels: ["com.apple.campo"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Siri AI

Runs the Siri app, home of Siri AI conversations. Users report it also draws the Spotlight search window in macOS 27.

macOS 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/siri-ai)

## Normal or not?

Seeing it with Siri turned off is not a fault by itself: launchd starts it at login for each user and keeps it alive, and several users report it still running.

## What you can do

- If Command-Space stopped opening Spotlight, check whether a Siri-blocking tool or debloat script disabled the launchd job com.apple.campo. Turn that rule off, then enable and bootstrap the job again in your user session. **Risk:** The Siri process comes back. The developer who reported this confirmed that, but had not yet tested Command-Space by hand. ([github.com](https://github.com/mskkhanh/Loop/pull/4), reported)
- To limit stored conversations, open System Settings \> Siri, click Keep Conversations and choose 30 days or 1 year. **Risk:** Permanently deletes older conversations. ([support.apple.com](https://support.apple.com/guide/mac-help/siri-ai-use-the-siri-app-q7ny3g54v9lk/mac), documented)

## Is Siri AI a virus?

The genuine Siri AI is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.campo"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Siri AI.app/Contents/MacOS/Siri AI`.

## Can I disable Siri AI?

- Command-Space no longer opens the Spotlight window, as a developer saw after a tool disabled and removed the com.apple.campo job. ([github.com](https://github.com/mskkhanh/Loop/pull/4), reported)
- The Siri app and its conversation window would probably be unavailable. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri. This turns off the assistant, but users report that the process keeps running.

## What does Siri AI do?

One developer's analysis describes the app, Siri AI.app, as a small interface shell, with planning and model work in other processes such as intelligenceflowd and privatecloudcomputed. Users report that Activity Monitor can show the same executable as either "Siri" or "Siri AI".

**Starts.** Kept running by launchd.

**Connected with.** Siri app, Siri AI (Beta), Spotlight search window (Command-Space), System Settings \> Siri.

**History.** Siri AI requires macOS 27 or later. A Hacker News commenter says the process that shows the Spotlight interface was called Spotlight before and is now called Siri.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 58 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 21.69 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, `kTCCServiceAppleEvents`, calendars, camera, `kTCCServiceFaceID`, `kTCCServiceLocation`, media library, microphone, photos, `kTCCServicePhotosAdd`, reminders, all files (Full Disk Access), `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`, `kTCCServiceWillow`.
- **Entitlements:** 319, among them private user data (17), protected system storage (20), credentials and keys (3), kernel and hardware (7), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.campo`.
- **Network:** No published list of hosts was found. One developer's logs show a Siri AI request served by Private Cloud Compute through separate processes, including privatecloudcomputed. Apple says conversation history syncs across devices signed in to the same Apple Account.

<details><summary>All 319 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.contacts`
- `com.apple.private.contactsui`
- `com.apple.private.photos.allowcollectionshare`
- `com.apple.private.photos.allowlibraryupgrade`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.photos.service.librarymanagement`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.events.subscriber`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`
- `com.apple.security.personal-information.contacts`
- `com.apple.security.personal-information.location`
- `com.apple.security.personal-information.photos-library`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.FindMy`
- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.MessagesMetaData`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.MobileDocuments`
- `com.apple.private.security.storage.Notes`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.SiriInference`
- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.private.security.storage.Spotlight`
- `com.apple.private.security.storage.Weather`
- `com.apple.private.security.storage.containers`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.private.security.storage.triald`
- `com.apple.private.security.storage.universalaccess`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.proactivepredictions`
- `com.apple.rootless.storage.shortcuts`

**Credentials and keys**

- `com.apple.keystore.allow.background-processing-assertions`
- `com.apple.keystore.lockassertion`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.hid.client.event-dispatch.internal`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.darkwake-control`
- `com.apple.private.iokit.powersource-control`
- `com.apple.private.kernel.override-cpumon`
- `com.apple.security.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.searchpartyd.securelocations.access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.network.system-token-fetch`
- `com.apple.security.network.client`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.Application`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.FaceTime.NoPrompt`
- `com.apple.Pasteboard.background-access`
- `com.apple.QuartzCore.global-capture`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.StatusKit.subscribe.types`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.amp.devices.client`
- `com.apple.apfs.unlock`
- `com.apple.app-distribution.private`
- `com.apple.assistant.cdm.client`
- `com.apple.assistant.client`
- `com.apple.assistant.request-dispatcher.uibridge-service`
- `com.apple.assistant.uibridge-service`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allow-identifying-output-device-details`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.system`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.corespotlight.privateindex.unsandboxed`
- `com.apple.developer.extension-host.widget-extension`
- `com.apple.developer.maps`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.duet.expertcenter.consumer`
- `com.apple.duetexpertd.assistant-actions`
- `com.apple.facetimemessagestored.service`
- `com.apple.familycircle.agent`
- `com.apple.feedbackd.remote-evaluation`
- `com.apple.filederivatives.derive`
- `com.apple.filederivatives.list`
- `com.apple.fileprovider.enumerate`
- `com.apple.fileprovider.extension-host`
- `com.apple.fileprovider.fetch-url`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.generativeexperiences.ExternalPartnerCredentialStorage`
- `com.apple.generativeexperiences.ExternalProviderService`
- `com.apple.generativeexperiences.agentMediaStore`
- `com.apple.generativeexperiences.agentSessionStore`
- `com.apple.generativeexperiences.corefollowup`
- `com.apple.intelligenceflow.context`
- `com.apple.intelligenceflow.contextIntelligence`
- `com.apple.intelligenceflow.contextTool`
- `com.apple.intelligenceflow.imageretrieval`
- `com.apple.intelligenceflow.internal`
- `com.apple.intelligenceflow.orchestrator`
- `com.apple.intelligenceflow.orchestrator.features`
- `com.apple.intelligenceflow.querydecoration`
- `com.apple.intelligenceflow.quota`
- `com.apple.intelligenceflow.toolbox`
- `com.apple.intelligenceflow.transcript-entity-querying`
- `com.apple.intelligenceflow.transcript-entity-querying.query-all-groups`
- `com.apple.intelligenceflow.uiContext`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.Knosis`
- `com.apple.intelligenceplatform.View`
- `com.apple.intelligenceplatform.knosis.indexes.read-only`
- `com.apple.intents.extension.discovery`
- `com.apple.intents.uiextension.discovery`
- `com.apple.itunesstored.private`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.time_zone`
- `com.apple.locationd.usage_oracle`
- `com.apple.mediaanalysisd.client`
- `com.apple.menubar.campo`
- `com.apple.mobileassetd.v2`
- `com.apple.mobilemail.mailservices`
- `com.apple.modelmanager.inference`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.pegasus.context`
- `com.apple.photos.bourgeoisie`
- `com.apple.powerexperience.powermode.update`
- `com.apple.private.CallHistory.read`
- `com.apple.private.ClipServices`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.Safari.History`
- `com.apple.private.SkyLight.event.monitor`
- `com.apple.private.SkyLight.systemgestures`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents-bundle-absolute-paths`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.appintents.trusted-entity-identifier`
- `com.apple.private.appleevents.allowedtosend`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstorecomponents`
- `com.apple.private.appstorecomponents.media-client-id`
- `com.apple.private.appstorecomponents.media-client-version`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assistant.analytics`
- `com.apple.private.assistant.client`
- `com.apple.private.assistant.settings`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.canrunwithoutvisibleui`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.canaccessanysharedfilelist`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespeech.corespeechservices`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.corespeech.xpc.remote`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corespotlight.sender`
- `com.apple.private.corewifi`
- `com.apple.private.dmd.emergency-mode`
- `com.apple.private.dmd.policy`
- `com.apple.private.dock.spotlight`
- `com.apple.private.email`
- `com.apple.private.familycircle`
- `com.apple.private.feedback.centralized-feedback`
- `com.apple.private.feedback.drafting`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.iaaccounts`
- `com.apple.private.imcore.imagent`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.ind.client`
- `com.apple.private.intelligenceflow.group-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.launchpad.list`
- `com.apple.private.launchservices.cansetapplicationstrusted`
- `com.apple.private.launchservices.disclaimroleasparentapplication`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.mailservice.all`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.menubar.allow`
- `com.apple.private.menubar.campo-takeover`
- `com.apple.private.metadata.exattrs`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.mobiletimerd`
- `com.apple.private.notificationcenter.menu`
- `com.apple.private.notificationcenter.siri`
- `com.apple.private.notificationcenter.snippet`
- `com.apple.private.notificationcenterui.alerts`
- `com.apple.private.notificationcenterui.nchostable`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.parsec.default-client`
- `com.apple.private.persona.adopt.any`
- `com.apple.private.persona.read`
- `com.apple.private.remindd`
- `com.apple.private.replicator.controller`
- `com.apple.private.safari.can-open-urls-with-topic`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screencontinuity.app-launch`
- `com.apple.private.screentime-downtime`
- `com.apple.private.screentime-setup`
- `com.apple.private.security.container-required`
- `com.apple.private.security.no-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.sessionkit.sessionContributor`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.siri.audiopowerupdate.xpc`
- `com.apple.private.siri.invoke`
- `com.apple.private.siri.invoke.text`
- `com.apple.private.siri.setup`
- `com.apple.private.siriappintentsd.orchestrator`
- `com.apple.private.skylight.event-tap.direct-touch`
- `com.apple.private.sleepd`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.private.sportskit.client`
- `com.apple.private.spotlight.parsec`
- `com.apple.private.spotlight.search.internal`
- `com.apple.private.ssr.voiceprofileservice`
- `com.apple.private.subscriptionservice.internal`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.suggestions.events`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.vfs.open-by-id`
- `com.apple.private.viewbridge.window.child.transparent`
- `com.apple.private.viewbridge.window.level`
- `com.apple.private.windowmanager`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.proactive.ActionPrediction.predictions`
- `com.apple.proactive.AppPrediction.predictions`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`
- `com.apple.proactive.appDirectory`
- `com.apple.proactive.client.predictions`
- `com.apple.proactive.eventtracker`
- `com.apple.routined.registration`
- `com.apple.runningboard.assertions.angeltarget`
- `com.apple.runningboard.assertions.angeltarget.campo`
- `com.apple.runningboard.assertions.shortcuts`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.posterkit.host`
- `com.apple.runningboard.process-state`
- `com.apple.searchd.appservice`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.device.bluetooth`
- `com.apple.security.device.microphone`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.scripting-targets`
- `com.apple.security.temporary-exception.apple-events`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.sharesheet.allow-custom-view`
- `com.apple.shortcuts.background-running`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.siri.activation.service`
- `com.apple.siri.inference.EntityMatcher.admin`
- `com.apple.siri.orchestration.prescribedaction`
- `com.apple.sirisuggestions.allow`
- `com.apple.spotlight.entitledattributes`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.telephonyutilities.callservicesdaemon.callprovidermanager`
- `com.apple.toolkit.request-reindex.allow`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.observer`
- `com.apple.watchlist.private`
- `com.apple.wifi.events`
- `com.apple.wifi.set_power`
- `fairplay-client`
- `platform-application`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.campo.plist`: The launchd job. One developer reports that it depends on two system feature flags, IntelligenceFlow/Campo and IntelligenceFlow/Linwood. ([source](https://github.com/heraisys-sas/reprise-harness/issues/395))
- `~/Library/Application Support/CampoUIInternal/SlidingHashedChatIDs.json`: Holds hashed chat identifiers, according to one developer's analysis. ([source](https://github.com/heraisys-sas/reprise-harness/issues/395))

## Management profile keys

- `com.apple.configuration.siri.settings: AllowSiriAI`: If false, disables Siri AI specific features. Declarative configuration, macOS 27.0 or later, supervised Macs only. Apple does not say whether this process stops. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))

## launchd jobs

- `com.apple.campo` (agent): `/System/Library/LaunchAgents/com.apple.campo.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Exploration : Siri AI (macOS 27) comme canal de Reprise, sans accessibilité](https://github.com/heraisys-sas/reprise-harness/issues/395) (GitHub, 2026-12-08): In French. Bundle analysis and log traces showing related services and the Private Cloud Compute path.
2. [Không đụng Siri AI (Spotlight), luật Siri mặc định tắt](https://github.com/mskkhanh/Loop/pull/4) (GitHub, 2026-12-09): In Vietnamese. How disabling com.apple.campo broke Command-Space, and how a tool was changed to avoid it.
3. [Ask HN: Is it impossible to disable Siri on macOS 27?](https://news.ycombinator.com/item?id=49786609) (Hacker News, 2026-09-21): Several users compare its behavior with Siri off, and when killed or disabled.
4. [Siri AI: Use the Siri app on Mac](https://support.apple.com/guide/mac-help/siri-ai-use-the-siri-app-q7ny3g54v9lk/mac) (Apple Support): Apple's guide to conversations, attachments, retention and sync in the app.

## What is missing

Why it gets busy, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about Siri AI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Siri%20AI%3A%20&process=Siri%20AI) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Siri%20AI%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
