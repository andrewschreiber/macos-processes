---
name: "photoanalysisd"
summary: "Analyzes your Photos library in the background so Photos can build Memories, group People, and search by scene or object."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PhotoAnalysis.framework/Versions/A/Support/photoanalysisd"
kind: agent
launchd_labels: ["com.apple.photoanalysisd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# photoanalysisd

Analyzes your Photos library in the background so Photos can build Memories, group People, and search by scene or object.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/photoanalysisd)

## Why is photoanalysisd using so much CPU?

- Many images were added or changed since the last session on mains power. ([eclecticlight.co](https://eclecticlight.co/2026/05/27/which-tasks-require-mains-power/), reported)
- A laptop is awake on mains power, and work has collected because some of its background services do not run on battery. ([eclecticlight.co](https://eclecticlight.co/2026/05/27/which-tasks-require-mains-power/), reported)
- Photos is closed. Apple says Photos on the Mac can detect pet photos as long as you are not using the app. ([support.apple.com](https://support.apple.com/105081), documented)

**Normal or not?** On an Apple silicon laptop, a burst that fills the E cores on mains power is reported as expected, mainly after many images were added or changed. Spotlight indexing can follow.

## What you can do

- Leave the laptop awake, on mains power, with Photos closed, which will probably let the analysis catch up. **Risk:** The Mac can be busy, and Spotlight indexing may follow. No source gives a reliable finish time. ([eclecticlight.co](https://eclecticlight.co/2026/05/27/which-tasks-require-mains-power/), inferred)
- If you need the CPU now, keep Photos open. A 2022 article reports that photoanalysisd is held back while Photos is running. **Risk:** Only delays the work; People, Memories and search stay incomplete until it runs. The report predates current macOS versions. ([eclecticlight.co](https://eclecticlight.co/2022/10/07/is-apple-scanning-the-images-on-my-mac/), reported)

## Is photoanalysisd a virus?

The genuine photoanalysisd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.photoanalysisd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PhotoAnalysis.framework/Versions/A/Support/photoanalysisd`.

## Can I disable photoanalysisd?

- Memories and People would probably miss new photos. (inferred)
- Scene and object search would probably miss new photos. (inferred)

## What does photoanalysisd do?

It is a launchd agent that runs as the logged-in user, and The Eclectic Light Company observed in 2022 that it is only active on images in Photos libraries, not loose image files. Its entitlements include access to mediaanalysisd, the Neural Engine service, and write access to photolibraryd; its man page lists photolibraryd and cloudphotod as related.

**Starts.** On demand.

**Connected with.** Photos, Memories in Photos, People & Pets in Photos, Scene and object search in Photos.

**History.** Its man page is dated November 2, 2016. Pet detection, a related Photos feature, came to the Mac with macOS Sonoma.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 3.83 s in the first hour after startup |
| Wakeups, idle desktop | 329 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars, media library, photos, `kTCCServiceReminder`, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 119, among them private user data (21), protected system storage (5), credentials and keys (1), kernel and hardware (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.photoanalysisd`.

<details><summary>All 119 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.photos.allowassetexpunge`
- `com.apple.private.photos.allowcollectionshare`
- `com.apple.private.photos.allowmemorymutation`
- `com.apple.private.photos.cpanalytics.allow`
- `com.apple.private.photos.cpanalytics.cache.write`
- `com.apple.private.photos.internaldirectory.data.read-write`
- `com.apple.private.photos.managedspotlightindex.read-write`
- `com.apple.private.photos.messages.access`
- `com.apple.private.photos.service.debug`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.photos.service.internal.library`
- `com.apple.private.photos.service.mediaconversion`
- `com.apple.private.photos.service.notification`
- `com.apple.private.photos.smartsharing.cache.write`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow-or-regional-prompt`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.Photos`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.shortcuts`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.CoreRoutine.LocationOfInterest.ExtendLifetime`
- `com.apple.CoreRoutine.Visit`
- `com.apple.PersonalizedSensingService`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.aned.private.allow`
- `com.apple.application-identifier`
- `com.apple.assistant.cdm.client`
- `com.apple.authkit.client.internal`
- `com.apple.chronoservices`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.people`
- `com.apple.developer.maps`
- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.generativeexperiences.availabilityService`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.View`
- `com.apple.itunescloud.delegate-account-store`
- `com.apple.itunescloud.delegation-provider`
- `com.apple.locationd.effective_bundle`
- `com.apple.mediaanalysisd.client`
- `com.apple.mediaanalysisd.generation.client`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.personalized-sensing-service`
- `com.apple.photos.bourgeoisie`
- `com.apple.photos.intelligence.mcDefaultOverwrite`
- `com.apple.posterboardservices.data-store`
- `com.apple.posterboardservices.data-store.accessSwitcherConfiguration`
- `com.apple.posterboardservices.data-store.refreshConfigurations`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applemediaservices`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.biome.read-write`
- `com.apple.private.corerecents`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.mediaanalysisd.datamanagement.embedding`
- `com.apple.private.mediaanalysisd.datamanagement.vuindex`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.photolibraryd.write-access`
- `com.apple.private.rtcreportingd`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.privatefederatedlearning.allowed`
- `com.apple.proactive.FaceSuggestions.xpc`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`
- `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`
- `com.apple.proactive.eventtracker`
- `com.apple.security.app-sandbox`
- `com.apple.security.assets.pictures.read-write`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.shortcuts.variable-injection`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.springboard.fetchDisplayConfigs`
- `com.apple.springboard.wallpaper.display-configuration`
- `com.apple.springboard.wallpaper.get`
- `com.apple.springboard.widget-metrics`
- `com.apple.symptom_analytics.query`
- `com.apple.sysmond.client`
- `com.apple.trial.client`
- `fairplay-client`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.photoanalysisd` (agent): `/System/Library/LaunchAgents/com.apple.photoanalysisd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Which tasks require mains power?](https://eclecticlight.co/2026/05/27/which-tasks-require-mains-power/) (The Eclectic Light Company, 2026-05-27): Explains which background services wait for mains power on macOS 26.5, and why this one fills the E cores.
2. [Does your MacBook Pro or Air need a lunchbreak?](https://eclecticlight.co/2025/01/27/does-your-macbook-pro-or-air-need-a-lunchbreak/) (The Eclectic Light Company, 2025-01-27): Shows which services are restricted on battery, including two parts of photoanalysisd.
3. [Is Apple scanning the images on my Mac?](https://eclecticlight.co/2022/10/07/is-apple-scanning-the-images-on-my-mac/) (The Eclectic Light Company, 2022-10-07): Separates it from Visual Look Up and Spotlight image indexing, and covers privacy.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about photoanalysisd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=photoanalysisd%3A%20&process=photoanalysisd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22photoanalysisd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
