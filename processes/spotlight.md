---
name: "Spotlight"
summary: "Probably runs the Command-Space search window, which finds apps, files, messages and clipboard items and runs quick actions."
summary_basis: inferred
path: "/System/Library/CoreServices/Spotlight.app/Contents/MacOS/Spotlight"
kind: agent
launchd_labels: ["com.apple.Spotlight"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Spotlight

Probably runs the Command-Space search window, which finds apps, files, messages and clipboard items and runs quick actions.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Spotlight search window (Command-Space), Spotlight clipboard history, Spotlight actions and quick keys, Siri conversations started from Spotlight in macOS 27, System Settings \> Spotlight |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26) |
| Discuss | [GitHub issues about Spotlight](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Spotlight%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Spotlight%3A%20&process=Spotlight) |

## What it does

launchd starts it as an agent for the logged-in user and keeps it alive, even when no search window is open. It uses AppKit, SearchUI and SpotlightUIInternal, and has entitlements for contacts, Safari history, location, App Intents and Apple's search service.

**History.** Spotlight replaced Sherlock 3 in 2005. macOS Tahoe 26 redesigned it and added browse modes, actions and clipboard history; macOS 26.1 added a choice of how long that history is kept. In macOS 27, Siri conversations also start in Spotlight when Siri AI (Beta) is on.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Spotlight"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Spotlight.app/Contents/MacOS/Spotlight`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The search window probably does not open with Command-Space. (inferred)
- Clipboard history, actions and quick keys are probably unavailable. (inferred)

**Supported way to turn it off.** No single off switch was found, but System Settings \> Spotlight has separate switches for app, system and clipboard results.

## Why it gets busy

**Normal or not?** Check the exact process name first: mdworker, mdworker\_shared and mds\_stores do file indexing, and mediaanalysisd recognizes text in images.

## What you can do

- If Spotlight shows unwanted copied text, click Clear Clipboard History in System Settings \> Spotlight, then click Clear. **Risk:** Older copied items are lost from Spotlight. ([documented](https://support.apple.com/guide/mac-help/mchl54d95e8a/mac))
- If one app fills the results, turn it off under Results from Apps in System Settings \> Spotlight. **Risk:** The app and its content no longer appear in Spotlight results. ([documented](https://support.apple.com/guide/mac-help/mchl54d95e8a/mac))
- If quick keys misbehave, use Reset Quick Keys in System Settings \> Spotlight. **Risk:** Custom quick keys are lost. ([documented](https://support.apple.com/guide/mac-help/mchl54d95e8a/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, `kTCCServiceAppleEvents`, calendars, `kTCCServiceLocation`, media library, photos, reminders, all files (Full Disk Access).
- **Entitlements:** 120, among them private user data (11), protected system storage (5), credentials and keys (1), kernel and hardware (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.Spotlight`, `com.apple.Spotlight.Preferences`, `com.apple.private.spotlight.mdwrite`.
- **Network:** Apple lists \*.smoot.apple.com on TCP port 443 for search services, including Siri, Spotlight, Lookup and Safari, and says Spotlight searches may send certain data to Apple to process requests. The source does not name this process.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.photos.service.internal.cloud`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.events.subscriber`, `com.apple.private.tcc.manager.access.read`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.personal-information.contacts`, `com.apple.security.personal-information.location`, `com.apple.security.personal-information.photos-library`

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MessagesMetaData`, `com.apple.private.security.storage.PhotosLibraries`, `com.apple.private.security.storage.triald`, `com.apple.rootless.storage.shortcuts`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`

**Network and iCloud:** `com.apple.icloud.fmfd.access`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.FaceTime.NoPrompt`, `com.apple.StatusKit.subscribe.types`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.amp.devices.client`, `com.apple.application-identifier`, `com.apple.assistant.cdm.client`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.maps`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duetexpertd.assistant-actions`, `com.apple.fileprovider.enumerate`, `com.apple.fileprovider.extension-host`, `com.apple.fileprovider.fetch-url`, `com.apple.intelligenceflow.context`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.Knosis`, `com.apple.intelligenceplatform.View`, `com.apple.intelligenceplatform.knosis.indexes.read-only`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.mediaanalysisd.client`, `com.apple.private.Safari.History`, `com.apple.private.SkyLight.systemgestures`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.applemediaservices`, `com.apple.private.appstorecomponents`, `com.apple.private.appstorecomponents.media-client-id`, `com.apple.private.appstorecomponents.media-client-version`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.corerecents`, `com.apple.private.coreservices.canaccessanysharedfilelist`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.dmd.policy`, `com.apple.private.dock.spotlight`, `com.apple.private.email`, `com.apple.private.familycircle`, `com.apple.private.generativesearch.client.search`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.launchservices.cansetapplicationstrusted`, `com.apple.private.launchservices.disclaimroleasparentapplication`, `com.apple.private.librarian.container-proxy`, `com.apple.private.menubar.allow`, `com.apple.private.mobiletimerd`, `com.apple.private.parsec.default-client`, `com.apple.private.persona.adopt.any`, `com.apple.private.replicator.controller`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.screencontinuity.app-launch`, `com.apple.private.screentime-downtime`, `com.apple.private.screentime-setup`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sharing.unlock-manager`, `com.apple.private.skylight.event-tap.direct-touch`, `com.apple.private.spotlight.cep-engagement-data`, `com.apple.private.spotlight.parsec`, `com.apple.private.spotlight.search.internal`, `com.apple.private.suggestions.contacts`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.proactive.AppPrediction.predictions`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`, `com.apple.proactive.appDirectory`, `com.apple.proactive.client.predictions`, `com.apple.proactive.eventtracker`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.apple-events`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.shortcuts.background-running`, `com.apple.shortcuts.stepwise-execution`, `com.apple.shortcuts.variable-injection`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.spotlight.photos.entitledattributes`, `com.apple.toolkit.request-reindex.allow`, `com.apple.watchlist.private`

</details>

## Management profile keys

- `allowSpotlightInternetResults`: In the com.apple.applicationaccess payload, false disables Spotlight Internet search results in Siri Suggestions. Available since macOS 10.11. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.Spotlight` (agent): `/System/Library/LaunchAgents/com.apple.Spotlight.plist`

## Security history

- [CVE-2026-145417](https://support.apple.com/en-us/150144), fixed in macOS Tahoe 26.7.4: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.
- [CVE-2026-132346](https://support.apple.com/en-us/150144), fixed in macOS Tahoe 26.7.4: An app may be able to access sensitive user data. Apple names the component Spotlight, not this process.
- [CVE-2026-132360](https://support.apple.com/en-us/150144), fixed in macOS Tahoe 26.7.4: An app may be able to gain root privileges. Apple names the component Spotlight, not this process.
- [CVE-2026-132335](https://support.apple.com/en-us/150144), fixed in macOS Tahoe 26.7.4: A malicious app may be able to break out of its sandbox. Apple names the component Spotlight, not this process.
- [CVE-2026-112557](https://support.apple.com/en-us/149522), fixed in macOS Tahoe 26.7.2: A malicious application may be able to bypass Privacy preferences. Apple names the component Spotlight, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Last Week on My Mac: Spotlight's eternal quest](https://eclecticlight.co/2026/07/12/last-week-on-my-mac-spotlights-eternal-quest/) (The Eclectic Light Company, 2026-07-12): Explains result ranking, with sample scores, and why Finder searches differ.
2. [Do More With Spotlight in macOS Tahoe](https://www.macrumors.com/how-to/do-more-with-spotlight-in-macos-tahoe/) (MacRumors, 2025-12-03): Shows browse modes, actions, quick keys and clipboard retention choices.

## Not known yet

- Result of removing it
- Why it gets busy
- Its files on disk

## Discuss Spotlight

Seen it use too much CPU, or know what is missing here? [Open an issue about Spotlight](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Spotlight%3A%20&process=Spotlight) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Spotlight%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spotlight.md)
