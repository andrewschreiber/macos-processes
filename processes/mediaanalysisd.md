---
name: "mediaanalysisd"
summary: "Analyzes images and videos with machine learning for Live Text, Visual Look Up, Spotlight search and Photos."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/MediaAnalysis.framework/Versions/A/mediaanalysisd"
kind: agent
launchd_labels: ["com.apple.mediaanalysisd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediaanalysisd

Analyzes images and videos with machine learning for Live Text, Visual Look Up, Spotlight search and Photos.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mediaanalysisd)

## Why is mediaanalysisd using so much CPU?

- Text extraction from new image files for Spotlight, which can run repeatedly for minutes and take long with many files. ([eclecticlight.co](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/), reported)
- Opening an image in an app such as Preview, which starts text and object recognition at high priority. ([eclecticlight.co](https://eclecticlight.co/2025/08/12/how-do-live-text-and-visual-look-up-work-now/), reported)
- Background analysis of the Photos library. 9to5Mac linked slowdowns on macOS 26.5 to it, but the cause was not confirmed. ([9to5mac.com](https://9to5mac.com/2026/06/03/mac-beachballs-or-lagging-performance-ai-photo-scanning-may-be-the-reason/), reported)
- Repeated visits to the same files with thousands of errors, reported by a user in Apple's forum. ([discussions.apple.com](https://web.archive.org/web/20261116221605/https://discussions.apple.com/thread/256084597), reported, not rechecked)
- Cache growth on macOS Sequoia. Users reported folders from 15 GB to 140 GB. The cause is not known. ([osxdaily.com](https://osxdaily.com/2025/01/08/com-apple-mediaanalysisd-cache-mac-storage-bloat-fix/), reported)

**Normal or not?** In one test on macOS 26.2, text extraction took about 0.25 seconds per file, in repeated sessions for about 6 minutes. The same files recurring with errors, or a cache of many gigabytes, matches the problem reports.

## What you can do

- If photo analysis slows the Mac, leave it connected to power overnight to let the analysis finish. **Risk:** None named by the source, which only suggests this and does not confirm that it worked. ([9to5mac.com](https://9to5mac.com/2026/06/03/mac-beachballs-or-lagging-performance-ai-photo-scanning-may-be-the-reason/), reported)
- If the cache is very large on macOS Sequoia, first install available macOS updates. Some users said 15.2 solved the growth. **Risk:** Reports are mixed, so the cache may still grow. ([osxdaily.com](https://osxdaily.com/2025/01/08/com-apple-mediaanalysisd-cache-mac-storage-bloat-fix/), reported)
- If the cache is still abnormally large, make a backup, then move the com.apple.mediaanalysisd folder in ~/Library/Containers/com.apple.mediaanalysisd/Data/Library/Caches/ to the Trash. **Risk:** Photos may repeat face and object analysis, using CPU again. The author's cache regrew by about 20 GB within weeks. ([osxdaily.com](https://osxdaily.com/2025/01/08/com-apple-mediaanalysisd-cache-mac-storage-bloat-fix/), reported)

## Is mediaanalysisd a virus?

The genuine mediaanalysisd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediaanalysisd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaAnalysis.framework/Versions/A/mediaanalysisd`.

## Can I disable mediaanalysisd?

- Probably Live Text selection and Visual Look Up in images. ([eclecticlight.co](https://eclecticlight.co/2025/08/12/how-do-live-text-and-visual-look-up-work-now/), inferred)
- Probably Spotlight results based on text or objects in new images. ([eclecticlight.co](https://eclecticlight.co/2025/08/19/what-happens-to-images-when-you-disable-live-text/), inferred)

**Supported way to turn it off.** No single switch is known. Live Text can be turned off in System Settings \> General \> Language & Region, but Visual Look Up and a more limited image analysis still run.

## What does mediaanalysisd do?

Apps reach it through VisionKit, and on Apple silicon its models use the Neural Engine. Its launchd job has separate services for Photos, HomeKit and an embedding store, and its entitlements cover the Photos library and HomeKit camera clips.

**Starts.** On demand.

**Connected with.** Live Text, Visual Look Up, Spotlight search for text and objects in images, Photos, Home (camera clips).

**History.** Users discussed it as early as macOS High Sierra. The Eclectic Light Company says its image analysis and text extraction for Spotlight came with macOS Sonoma.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 19 MB |
| CPU time, idle desktop | 0.32 s in 30 minutes, 5.67 s in the first hour after startup |
| Wakeups, idle desktop | 14 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, photos, `kTCCServiceWillow`.
- **Entitlements:** 59, among them private user data (9), protected system storage (4), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.mediaanalysisd.analysis`, `com.apple.mediaanalysisd.computeservice`, `com.apple.mediaanalysisd.embeddingstore`.
- **Network:** Visual Look Up connects to an Apple server under smoot.apple.com to identify objects, and Live Text may connect to Apple, possibly to update language files, according to third-party log analysis. A software firewall may show these connections under mediaanalysisd.

<details><summary>All 59 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.photos.allowcollectionshare`
- `com.apple.private.photos.coresceneunderstanding.taxonomy.read-write`
- `com.apple.private.photos.service.debug`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.photos.service.internal.library`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.location`

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.Photos`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.remotemanagementd`

**Kernel and hardware**

- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.MobileAsset.SoftwareUpdate`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.TextUnderstanding.process`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.aned.private.allow`
- `com.apple.application-identifier`
- `com.apple.coreaudio.allow-amr-decode`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.developer.homekit`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.mediaanalysisd.access.client`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.pegasus.context`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.writer`
- `com.apple.private.ciphermld.allow`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.homekit`
- `com.apple.private.homekit.cameraclips`
- `com.apple.private.homekit.person-manager`
- `com.apple.private.managed-settings.apply`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.photoanalysisd.access`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.shazamkit.allow-signature-generation`
- `com.apple.private.stickers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.eventtracker`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.spotlight.photos.entitledattributes`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`

</details>

## Files

- `~/Library/Containers/com.apple.mediaanalysisd/Data/Library/Caches/`: Cache folder, reported to grow to many gigabytes on macOS Sequoia. ([source](https://osxdaily.com/2025/01/08/com-apple-mediaanalysisd-cache-mac-storage-bloat-fix/))

## launchd jobs

- `com.apple.mediaanalysisd` (agent): `/System/Library/LaunchAgents/com.apple.mediaanalysisd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [How QuickLook Preview doesn't tell Apple about images](https://eclecticlight.co/2023/01/27/how-quicklook-preview-doesnt-tell-apple-about-images/) (The Eclectic Light Company, 2023-01-27): Examines firewall alerts for this process and what the connections were for.
2. [How Spotlight indexes in Golden Gate](https://eclecticlight.co/2026/10/20/how-spotlight-indexes-in-golden-gate/) (The Eclectic Light Company, 2026-10-20): Log timings of text extraction from new files on macOS 27.0.1.
3. [In the background: Spotlight indexing](https://eclecticlight.co/2026/02/10/in-the-background-spotlight-indexing/) (The Eclectic Light Company, 2026-02-10): Duration and priority of text extraction after startup on macOS 26.2.
4. [Fixing mediaanalysisd Storage and CPU Use](https://mjtsai.com/blog/2025/07/07/fixing-mediaanalysisd-storage-and-cpu-use/) (Michael Tsai, 2025-07-07): Reports of storage and CPU problems, with reader comments up to macOS 26.1.
5. [How do Live Text and Visual Look Up work now?](https://eclecticlight.co/2025/08/12/how-do-live-text-and-visual-look-up-work-now/) (The Eclectic Light Company, 2025-08-12): Follows one image through the logs, from first request to network query.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about mediaanalysisd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaanalysisd%3A%20&process=mediaanalysisd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaanalysisd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
