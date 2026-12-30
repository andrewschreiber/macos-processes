---
name: "searchtoold"
summary: "Probably searches your mail, messages, photos, contacts, files and other personal content for Siri and Apple Intelligence; undocumented by Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/OmniSearch.framework/Versions/A/searchtoold"
kind: agent
launchd_labels: ["com.apple.searchtoold"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# searchtoold

Probably searches your mail, messages, photos, contacts, files and other personal content for Siri and Apple Intelligence; undocumented by Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri (probable), Apple Intelligence (probable), Spotlight (probable) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about searchtoold](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22searchtoold%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=searchtoold%3A%20&process=searchtoold) |

## What it does

This Apple launchd agent in the private OmniSearch framework runs as the logged-in user and offers the Mach service com.apple.omniSearch.search. Its entitlements, which cover internal Spotlight search, contacts, mail, the Messages database, photos, HomeKit and on-device intelligence services, suggest a shared search service, but no public source confirms which system parts call it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.omniSearch.searchtoold"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/OmniSearch.framework/Versions/A/searchtoold`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceFileProviderDomain`, `kTCCServiceLiverpool`, media library, photos, `kTCCServiceReminder`, `kTCCServiceSiriAccess`, all files (Full Disk Access), `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`, `kTCCServiceWillow`.
- **Entitlements:** 110, among them private user data (9), protected system storage (10), credentials and keys (1), kernel and hardware (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.omniSearch.search`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.photos.service.debug`, `com.apple.private.photos.service.internal.cloud`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.ts.addressbook`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.Photos`, `com.apple.private.security.storage.PhotosLibraries`, `com.apple.private.security.storage.SiriFeatureStore`, `com.apple.private.security.storage.SiriVocabulary`, `com.apple.private.security.storage.Spotlight`, `com.apple.private.security.storage.SystemPolicyAllFiles`, `com.apple.rootless.storage.SystemPolicyAllFiles`, `com.apple.rootless.storage.coreduet_knowledge_store`, `com.apple.rootless.storage.shortcuts`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.Contacts.database-allow`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.assistant.cdm.client`, `com.apple.coreduetd.allow`, `com.apple.developer.homekit`, `com.apple.diagnosticpipeline.request`, `com.apple.duet.activityscheduler.allow`, `com.apple.filederivatives.derive`, `com.apple.fileprovider.enumerate`, `com.apple.frontboard.launchapplications`, `com.apple.generativeexperiences.availabilityService`, `com.apple.homed.xpc`, `com.apple.intelligenceflow.internal`, `com.apple.intelligenceflow.orchestrator`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.KnowledgeConstruction`, `com.apple.intelligenceplatform.View`, `com.apple.itunescloud.music-subscription-status-service`, `com.apple.itunescloudd.private`, `com.apple.itunescloudd.xpc`, `com.apple.linkd.registry`, `com.apple.locationd.effective_bundle`, `com.apple.mediaanalysisd.client`, `com.apple.mobilemail.mailservices`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.pegasus.context`, `com.apple.photos.bourgeoisie`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.appintents.connection`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.email`, `com.apple.private.filebrowsingservices.path-resolver-client`, `com.apple.private.generativesearch.client.search`, `com.apple.private.homekit`, `com.apple.private.imcore.spi.database-access`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.photoanalysisd.access`, `com.apple.private.security.no-container`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.spotlight.parsec`, `com.apple.private.spotlight.search.internal`, `com.apple.private.suggestions`, `com.apple.private.suggestions.contacts`, `com.apple.private.suggestions.events`, `com.apple.private.xpc.launchd.app-server`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`, `com.apple.runningboard.launchprocess`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.spotlight.entitledattributes`, `com.apple.spotlight.photos.entitledattributes`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.openurlinbackground`, `com.apple.trial.client`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.searchtoold` (agent): `/System/Library/LaunchAgents/com.apple.searchtoold.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss searchtoold

Seen it use too much CPU, or know what is missing here? [Open an issue about searchtoold](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=searchtoold%3A%20&process=searchtoold) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22searchtoold%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/searchtoold.md)
