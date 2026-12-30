---
name: "photolibraryd"
summary: "The macOS agent that handles photo library requests from Photos and other apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PhotoLibraryServices.framework/Versions/A/Support/photolibraryd"
kind: agent
launchd_labels: ["com.apple.photolibraryd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# photolibraryd

The macOS agent that handles photo library requests from Photos and other apps.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/photolibraryd)

## Why is photolibraryd using so much CPU?

- Some users on macOS Sonoma 14.0 and 14.1 saw it use about 45 GB of memory; one tied this to the hidden Syndication library. ([discussions.apple.com](https://web.archive.org/web/20261116111044/https://discussions.apple.com/thread/255232066), reported, not rechecked)
- Users have reported high CPU use together with photoanalysisd, the photo analysis agent. ([discussions.apple.com](https://web.archive.org/web/20261116233923/https://discussions.apple.com/thread/254536555), reported, not rechecked)

## What you can do

- If the library seems damaged, quit Photos, hold Command and Option while reopening it, then click Repair. **Risk:** Apple advises backing up first. Large libraries can take a long time, and iCloud Photos checks the library again afterward. ([support.apple.com](https://support.apple.com/en-us/118221), documented)
- Check the size of ~/Library/Photos/Libraries/Syndication.photoslibrary. Some users have reported tens of GB. To reduce it, delete unwanted images and videos in Messages. **Risk:** Do not delete the library itself: The Eclectic Light Company strongly advises against it and says you are likely to lose images and videos from Messages. ([eclecticlight.co](https://eclecticlight.co/2025/12/12/did-you-know-your-photos-are-being-syndicated/), reported)

## Is photolibraryd a virus?

The genuine photolibraryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.photolibraryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PhotoLibraryServices.framework/Versions/A/Support/photolibraryd`.

## Can I disable photolibraryd?

- Probably Photos and other apps that ask for the photo library could not read or change it. (inferred)

## What does photolibraryd do?

Apple's man page lists cloudphotod, mstreamd and photoanalysisd as related agents. It runs as the logged-in user, launchd keeps it alive, and its job offers a Photos service, two Spotlight receivers and a cache deletion service, with entitlements that include Messages storage and the iMessage database.

**Starts.** Restarted under conditions.

**Connected with.** Photos app, System Photo Library, iCloud Photos, Photo search in Spotlight, Photos shared in Messages.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, photos, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 81, among them private user data (10), protected system storage (5), credentials and keys (1), kernel and hardware (2), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.corespotlight.receiver.photos`, `com.apple.corespotlight.receiver.photos.search`, `com.apple.photolibraryd.cacheDelete`, `com.apple.photos.service`.

<details><summary>All 81 entitlements</summary>

**Private user data**

- `com.apple.private.photos.allowcollectionshare`
- `com.apple.private.photos.migration.access`
- `com.apple.private.photos.service.mediaconversion`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.events.subscriber`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.access.report`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.MessagesEscrow`
- `com.apple.private.security.storage.Notes`
- `com.apple.private.security.storage.containers`
- `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.icloud-account-access`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `backupd-connection-initiate`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.SensitiveContentAnalysis.intervention.host`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.sensitivecontentanalysis.client`
- `com.apple.developer.siri`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.imdpersistence.IMDPersistenceAgent-Syndication`
- `com.apple.locationd.effective_bundle`
- `com.apple.mediaanalysis.datastore.client`
- `com.apple.mediaanalysisd.client`
- `com.apple.mediastream.mstreamd-access`
- `com.apple.mobile.keybagd.UserManager.logout`
- `com.apple.photos.background-upload`
- `com.apple.photos.bourgeoisie`
- `com.apple.private.CacheDelete`
- `com.apple.private.allow-explicit-graphics-priority`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.writer`
- `com.apple.private.cloudphotod.access`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.receiver`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.imcore.imdpersistence.database-access`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.mediaanalysisd.datamanagement.embedding`
- `com.apple.private.mediaanalysisd.datamanagement.vuindex`
- `com.apple.private.photoanalysisd.access`
- `com.apple.private.screentime-communication`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.eventtracker`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.assets.pictures.read-write`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.spaceattribution.private`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.symptom_diagnostics.report`
- `com.apple.trial.client`

</details>

## Files

- `~/Pictures/Photos Library.photoslibrary`: Default photo library, stored in the Pictures folder by default, according to Apple. ([source](https://support.apple.com/en-us/118221))
- `~/Library/Photos/Libraries/Syndication.photoslibrary`: Hidden library of photos, videos, GIFs and stickers shared in Messages. ([source](https://eclecticlight.co/2025/12/12/did-you-know-your-photos-are-being-syndicated/))

## Management profile keys

- `allowCloudPhotoLibrary`: If false, turns off iCloud Photos and removes photos not fully downloaded from local storage. Not documented to stop photolibraryd. Payload: com.apple.applicationaccess. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.photolibraryd` (agent): `/System/Library/LaunchAgents/com.apple.photolibraryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Sonoma Photos.app 14.0 and 14.1 very slow, photolibraryd using 40 GB of memory](https://web.archive.org/web/20261116111044/https://discussions.apple.com/thread/255232066) (Apple Community, archived copy): User reports of extreme memory use, and one user's result after removing the Syndication library.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about photolibraryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=photolibraryd%3A%20&process=photolibraryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22photolibraryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
