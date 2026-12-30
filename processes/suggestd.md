---
name: "suggestd"
summary: "Reads content from Spotlight, Mail, Messages and other apps to detect contacts, events and names for suggestions and personalization."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CoreSuggestions.framework/Versions/A/Support/suggestd"
kind: agent
launchd_labels: ["com.apple.suggestd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# suggestd

Reads content from Spotlight, Mail, Messages and other apps to detect contacts, events and names for suggestions and personalization.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/suggestd)

## Why is suggestd using so much CPU?

- New app content has to be processed; a large mail import or sync probably causes a long burst of work. (inferred)
- Users reported high CPU use on macOS Monterey; a reply said that the update to 12.2 helped. ([discussions.apple.com](https://web.archive.org/web/20261116204640/https://discussions.apple.com/thread/253633835), reported, not rechecked)

## What you can do

- Turn off suggestions for a single app, such as Mail, in System Settings \> Siri \> Suggestions. This probably reduces the work for that app's content. **Risk:** No suggested actions in that app. ([support.apple.com](https://support.apple.com/en-kz/guide/mac-help/mchl31570551/mac), inferred)
- To stop found events in Calendar, turn off Show Siri Suggestions in application in System Settings \> Siri \> Siri Suggestions & Privacy \> Calendar. **Risk:** Deletes unconfirmed event suggestions and hides the Siri Suggestions calendar. ([support.apple.com](https://support.apple.com/bn-in/guide/calendar/iclc121e66ee/27.0/mac/27), documented)

## Is suggestd a virus?

The genuine suggestd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.suggestd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSuggestions.framework/Versions/A/Support/suggestd`.

## Can I disable suggestd?

- Found in Apps, Proactive QuickType, and Keyboard, Siri and News personalization, which the man page says suggestd powers, probably stop getting new data. (inferred)
- Calendar probably gets no new events that Siri finds in apps such as Mail. ([support.apple.com](https://support.apple.com/bn-in/guide/calendar/iclc121e66ee/27.0/mac/27), inferred)

**Supported way to turn it off.** System Settings \> Siri \> Suggestions turns suggestions on or off for each app. Apple does not say that it stops suggestd.

## What does suggestd do?

This per-user launchd agent from the private CoreSuggestions framework also registers services for Spotlight content, smart replies, summarization and the PersonalizationPortrait system. Its entitlements cover sensitive data such as call history, health data and the pasteboard, so its name can appear next to such access in telemetry.

**Starts.** On demand.

**Connected with.** Siri Suggestions, Events found in apps (Calendar), Contacts found in apps, Keyboard suggestions (QuickType), News personalization.

**History.** A user reported seeing it after an update to OS X El Capitan. In November 2019 a researcher showed that the Suggestions database held readable text from encrypted Apple Mail messages. A February 2020 report said macOS 10.15.3 fixed this.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 1.03 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, media library, reminders.
- **Entitlements:** 144, among them private user data (8), protected system storage (7), credentials and keys (1), Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** 38, for example `com.apple.ProactiveSummarization.server`, `com.apple.aps.suggestd`, `com.apple.corespotlight.receiver.suggestions`.
- **Network:** Its connections are not documented, but it has entitlements for Apple push notifications and iCloud and links CloudKit, so it can probably contact those services.

<details><summary>All 144 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.contacts`
- `com.apple.private.healthkit.authorization_bypass`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`
- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.MessagesMetaData`
- `com.apple.private.security.storage.Suggestions`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.triald`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.network.socket-delegate`

**Other**

- `application-identifier`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.Maps.MapsSync.access`
- `com.apple.Pasteboard.background-access`
- `com.apple.Pasteboard.originating-bundle-id-query`
- `com.apple.Pasteboard.paste-unchecked`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.TextUnderstanding.DocumentUnderstandingHarvesting`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.authkit.client.private`
- `com.apple.bulletinboard.settings`
- `com.apple.cards.all-access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.developer.healthkit`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.feedbackd.remote-evaluation`
- `com.apple.finance.private`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.generativeexperiences.classification`
- `com.apple.generativeexperiences.summarization`
- `com.apple.generativeexperiences.textcomposition`
- `com.apple.geoservices.navigation_info`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.Knosis`
- `com.apple.intelligenceplatform.View`
- `com.apple.intelligenceplatform.knosis.indexes.read-only`
- `com.apple.intents.extension.discovery`
- `com.apple.itunesstored.private`
- `com.apple.linkd.registry`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.maps.model-access`
- `com.apple.mediaanalysisd.analysis`
- `com.apple.mediaanalysisd.client`
- `com.apple.mlruntime.host.ondemand`
- `com.apple.mlruntime.host.ondemandplugin`
- `com.apple.mobilemail.mailservices`
- `com.apple.personalization.notificationCategorization`
- `com.apple.private.CallHistory.read`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.AutocorrectionTesterDESPlugin`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.CoreSuggestions.SemlPlugin`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.QuickTypeDESPlugin`
- `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.proactive.PMLDESPlugin`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.allow-explicit-graphics-priority`
- `com.apple.private.appintents.connection`
- `com.apple.private.applemediaservices`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.sync`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.canmodifyanyuseractivity`
- `com.apple.private.ciphermld.allow`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.allowedToMatchUserActivities`
- `com.apple.private.coreservices.cangetcurrentactivityinfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespotlight.allowmessagescontent`
- `com.apple.private.corespotlight.allownotifications`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.dark-wake`
- `com.apple.private.dmd.emergency-mode`
- `com.apple.private.dmd.policy`
- `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.updates.client-identifiers`
- `com.apple.private.dprivacyd.allow`
- `com.apple.private.email`
- `com.apple.private.feedback.centralized-feedback`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.reversetemplated`
- `com.apple.private.rtcreportingd`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.suggestions.deliveries`
- `com.apple.private.suggestions.events`
- `com.apple.private.suggestions.internal`
- `com.apple.private.suggestions.ipsos`
- `com.apple.private.suggestions.mail`
- `com.apple.private.suggestions.mail-intelligence`
- `com.apple.private.suggestions.reminders`
- `com.apple.private.suggestions.spotlightknowledged`
- `com.apple.private.suggestions.urls`
- `com.apple.private.ubiquity-kvstore-access`
- `com.apple.private.usernotifications.settings`
- `com.apple.private.xpc.domain-extension`
- `com.apple.privatefederatedlearning.allowed`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.QuickType`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.launchprocess`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-groups`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.watchlist.private`
- `com.apple.wifi.manager-access`
- `seatbelt-profiles`

</details>

## Files

- `~/Library/Suggestions/snippets.db`: snippets.db, in the Suggestions folder: In 2019 a researcher found readable text of encrypted Apple Mail messages in it. The source gives no full path. We did not confirm that macOS 27 still uses this file. ([source](https://cybersecuritynews.com/s-mime-encrypted-emails-as-plain-text/))

## launchd jobs

- `com.apple.suggestd` (agent): `/System/Library/LaunchAgents/com.apple.suggestd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Biome isn't about biometrics, but suggestions](https://eclecticlight.co/2022/06/27/biome-isnt-about-biometrics-but-suggestions/) (The Eclectic Light Company, 2022-06-27): Uses log entries to show how suggestd, ProactiveHarvesting and Biome work together.
2. [Apple to Fix macOS Mail Vulnerability That Leaves Text of Some Encrypted Emails Readable](https://www.macrumors.com/2019/11/08/apple-fixing-macos-mail-vulnerability/) (MacRumors, 2019-11-08): Gives Apple's response and the setting that stopped storage of new Mail text.
3. [Siri Stores Encrypted E-mails in Plain Text](https://mjtsai.com/blog/?p=27225) (Michael Tsai, 2019-11-06): Follows the 2019 database problem from discovery to the reported fix in macOS 10.15.3.
4. [Suggestd process causes high CPU usage - macOS Monterey](https://web.archive.org/web/20261116204640/https://discussions.apple.com/thread/253633835) (Apple Community, archived copy): User reports of high CPU use on Monterey and the 12.2 reply.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about suggestd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=suggestd%3A%20&process=suggestd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22suggestd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
