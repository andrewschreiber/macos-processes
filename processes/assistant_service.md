---
name: "assistant_service"
summary: "Probably a per-user Siri helper that runs parts of requests, such as app actions and smart home commands."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/Support/assistant_service"
kind: agent
launchd_labels: ["com.apple.assistant_service"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# assistant\_service

Probably a per-user Siri helper that runs parts of requests, such as app actions and smart home commands.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/assistant_service)

## Why is assistant\_service using so much CPU?

- Siri is invoked. ([howtogeek.com](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/), reported)
- Spotlight is searched, for example for a contact or calendar appointment. ([howtogeek.com](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/), reported)

**Normal or not?** In 2018, How-To Geek saw only a small, brief rise when Siri or Spotlight was used, and says that it should not spike the CPU.

## What you can do

- For CPU spikes, How-To Geek suggests considering turning off Siri entirely. **Risk:** Siri stops working. ([howtogeek.com](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/), reported)

## Is assistant\_service a virus?

The genuine assistant\_service is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.assistant_service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AssistantServices.framework/Versions/A/Support/assistant_service`.

## Can I disable assistant\_service?

- Probably Siri requests that need an app, smart home device or media control. (inferred)

**Supported way to turn it off.** System Settings \> Siri \> Turn Off Siri (macOS 27); in macOS 26 the sidebar item is Apple Intelligence & Siri. No source confirms that the process then stops running.

## What does assistant\_service do?

This launchd agent in Apple's private AssistantServices framework has Mach services including com.apple.siri.execution\_service and com.apple.siri.flowtools\_xpc\_service, which suggests that it carries out Siri requests for other processes. Its entitlements cover HomeKit, HealthKit, Find My, Maps, media control and Messages, but Apple has no man page for it, so its exact share of the work is not documented.

**Starts.** On demand.

**Connected with.** Siri, Dictation, Spotlight.

**History.** It has been part of macOS since at least June 2018, when How-To Geek described it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, media library, microphone, reminders, all files (Full Disk Access), `kTCCServiceWillow`.
- **Entitlements:** 185, among them private user data (13), protected system storage (11), credentials and keys (1), kernel and hardware (1), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** `com.apple.assistant_service`, `com.apple.siri.encore_xpc_service`, `com.apple.siri.execution_service`, `com.apple.siri.flowtools_xpc_service`, `com.apple.siri.shared_flow_plugin_service`.

<details><summary>All 185 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.calendar.watchos-mutable-database`
- `com.apple.private.contacts`
- `com.apple.private.healthkit`
- `com.apple.private.healthkit.read_authorization_override`
- `com.apple.private.healthkit.write_authorization_override`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.FindMy`
- `com.apple.private.security.storage.HomeKit`
- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.Notes`
- `com.apple.private.security.storage.SiriFeatureStore`
- `com.apple.private.security.storage.SiriInference`
- `com.apple.private.security.storage.SiriReferenceResolution`
- `com.apple.private.security.storage.SiriVocabulary`
- `com.apple.private.security.storage.universalaccess`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.searchpartyd.beaconmanager`
- `com.apple.icloud.searchpartyd.ownersession`
- `com.apple.icloud.searchpartyd.pairingmanager`
- `com.apple.icloud.searchpartyd.securelocations.access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `FairPlay-Classic-Client`
- `_Cryptex`
- `adi-client`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.SharingServices`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accessibility.SpeakThisServices`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.aosnotification.aosnotifyd-access`
- `com.apple.application-identifier`
- `com.apple.assertiond.system-shell`
- `com.apple.assistant.flow_service`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.system`
- `com.apple.bulletinboard.settings`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.coreaudio.allow-amr-decode`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.people`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.healthkit`
- `com.apple.developer.homekit`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.expertcenter.consumer`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.fitcore`
- `com.apple.generativeexperiences.generativeexperiencessession`
- `com.apple.homekit.private-spi-access`
- `com.apple.imagent`
- `com.apple.intelligenceplatform.View`
- `com.apple.intents.extension.discovery`
- `com.apple.itunescloud.delegation-provider`
- `com.apple.itunescloudd.private`
- `com.apple.itunesstored.private`
- `com.apple.linkd.extension`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.status`
- `com.apple.locationd.usage_oracle`
- `com.apple.maps.ipc-access`
- `com.apple.mediaremote.device-info`
- `com.apple.mediaremote.remote-control-discovery`
- `com.apple.mediaremote.send-commands`
- `com.apple.messages.composeclient`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.pegasus.context`
- `com.apple.private.CallHistory.read`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.ShazamKit`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.applemediaservices`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.assistant.analytics`
- `com.apple.private.assistant.security`
- `com.apple.private.assistant.settings`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.coreaudio.initiatetemporarybackgroundplayback.allow`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.email`
- `com.apple.private.familycircle`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.homekit`
- `com.apple.private.homekit.allow-secure-access`
- `com.apple.private.homekit.assistant-identifiers`
- `com.apple.private.homekit.home-location`
- `com.apple.private.homekit.location`
- `com.apple.private.imcore.imdpersistence.database-access`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.mailservice.delivery`
- `com.apple.private.mobiletimerd`
- `com.apple.private.notificationcenter.siri`
- `com.apple.private.remindd`
- `com.apple.private.rsr-cryptex-access`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.shazamkit.allow-external-audio-recording`
- `com.apple.private.shazamkit.allow-internal-audio-recording`
- `com.apple.private.siri-morphunassetsupdaterd`
- `com.apple.private.siri.client_lite`
- `com.apple.private.siri.external_request`
- `com.apple.private.siri.media-indexer`
- `com.apple.private.sleepd`
- `com.apple.private.social.facebook.upload`
- `com.apple.private.subscriptionservice.internal`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.suggestions.events`
- `com.apple.private.tipsd.assistant`
- `com.apple.private.translation`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.xpc.launchd.app-server`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`
- `com.apple.proactive.PersonalizationPortrait.QuickType`
- `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.launchprocess`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.shortcuts.import-shortcuts`
- `com.apple.siri.flowtools_xpc_snippet_service`
- `com.apple.siri.location`
- `com.apple.siri.orchestration.configuration`
- `com.apple.siri.orchestration.intelligencesession`
- `com.apple.siri.pommes_search_xpc_service`
- `com.apple.siriinferenced`
- `com.apple.siriknowledged`
- `com.apple.sirisuggestions.allow`
- `com.apple.spotlight.search`
- `com.apple.tailspin.dump-output`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.visualvoicemail.client`
- `com.apple.wifi.manager-access`

</details>

## Management profile keys

- `com.apple.configuration.siri.settings: Enabled`: If false, disables Siri. Declarative, supervised Macs, macOS 26.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.configuration.siri.settings: AllowSiriAI`: If false, disables only the Siri AI features, not Siri itself. macOS 27.0 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/siri.settings.yaml))
- `com.apple.applicationaccess: allowAssistant`: If false, disables Siri. macOS 14.0 or later; deprecated in 26.4 in favor of the declarative Siri configuration. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.assistant_service` (agent): `/System/Library/LaunchAgents/com.apple.assistant_service.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What Are assistant\_service and assistantd, and Why Are They Running on my Mac?](https://www.howtogeek.com/354897/what-are-assistant_service-and-assistantd-and-why-are-they-running-on-my-mac/) (How-To Geek, 2018-06-07): Shows how the author tied both processes to Siri and Spotlight, and covers assistantd's Contacts access requests.

## What is missing

Result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about assistant\_service](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assistant_service%3A%20&process=assistant_service) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assistant_service%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
