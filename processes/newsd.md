---
name: "newsd"
summary: "Background agent for Apple News that downloads content; its job names point to feeds, the Today feed, links and analytics."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/NewsDaemon.framework/newsd"
kind: agent
launchd_labels: ["com.apple.newsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# newsd

Background agent for Apple News that downloads content; its job names point to feeds, the Today feed, links and analytics.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/newsd)

## Why it gets busy

- A download problem reported on macOS Big Sur: newsd fetched huge amounts of data. Apple had no fix in January 2021. ([9to5mac.com](https://9to5mac.com/2021/01/25/fix-apple-news-download-bug-macos-big-sur/), reported)
- Users also reported large downloads on macOS Monterey. ([discussions-jp-prz.apple.com](https://web.archive.org/web/20261116112927/https://discussions.apple.com/thread/255277107), reported, not rechecked)
- Users also reported a filled internet connection on macOS Ventura. ([discussions.apple.com](https://web.archive.org/web/20261116111855/https://discussions.apple.com/thread/254704052), reported, not rechecked)
- Possibly automatic downloads of Apple News+ issues, inferred from newsd's download service. Apple says these run only when News is open and the Mac is online and plugged in. ([support.apple.com](https://support.apple.com/en-euro/guide/news/iphca74e7adb/7.1/mac), inferred)

## What you can do

- Turn off News in the iCloud settings of your Apple Account, as Apple Support staff reportedly suggested for the Big Sur problem. **Risk:** News on this Mac stops syncing with your other devices; macOS may ask whether to keep or delete its iCloud News data. ([9to5mac.com](https://9to5mac.com/2021/01/25/fix-apple-news-download-bug-macos-big-sur/), reported)
- With Apple News+, deselect "Automatically download issues" in the News app settings. **Risk:** New issues are not ready offline; no source confirms that this cures heavy traffic. ([support.apple.com](https://support.apple.com/en-euro/guide/news/iphca74e7adb/7.1/mac), inferred)
- Block newsd in an outgoing firewall. One Big Sur user reported that LuLu worked after turning off iCloud sync did not. **Risk:** News will probably stop getting new stories while blocked. ([discussions.apple.com](https://web.archive.org/web/20261116095821/https://discussions.apple.com/thread/252209292), reported, not rechecked)

## Is newsd a virus?

The genuine newsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.newsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/NewsDaemon.framework/newsd`.

## Can I disable newsd?

- Probably background updates of feeds and the Today feed. (inferred)
- Probably News downloads, and opening Apple News links that newsd must resolve. (inferred)
- Probably News push notifications and Live Activities. (inferred)

## What does newsd do?

It runs as the logged-in user, from Apple's private NewsDaemon framework. Apple has no man page for it, so how it splits work with the News app is not publicly described.

**Starts.** On demand.

**Connected with.** Apple News app, Apple News+ issue downloads, News sync through iCloud, News Today feed.

**History.** The press covered heavy newsd downloads by January 2021, on macOS Big Sur; later user reports name Monterey and Ventura. No source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 38, among them Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.aps.newsd`, `com.apple.newsd.analytics`, `com.apple.newsd.download`.
- **Network:** Big Sur reports tie its traffic to apple.news and c.apple.news. Its entitlements also allow Apple push notifications and iCloud (CloudKit).

<details><summary>All 38 entitlements</summary>

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.network.socket-delegate`

**Other**

- `adi-client`
- `application-identifier`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.itunesstored.private`
- `com.apple.news.ScoringService.allow`
- `com.apple.pegasus.context`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.activitykit.unboundedActivityRequester`
- `com.apple.private.applemediaservices`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.customPushProcessIdentifier`
- `com.apple.private.sessionkit.permitMultipleProcessInputs`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.eventtracker`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.ts.power-assertions`
- `com.apple.sessionkit.broadcastPush`
- `fairplay-client`

</details>

## launchd jobs

- `com.apple.newsd` (agent): `/System/Library/LaunchAgents/com.apple.newsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [How to fix Apple News download bug on macOS Big Sur](https://9to5mac.com/2021/01/25/fix-apple-news-download-bug-macos-big-sur/) (9to5Mac, 2021-01-25): Explains the Big Sur problem and Apple Support's suggested iCloud steps.
2. [newsd process on Big Sur downloading MASSIVE amounts of traffic](https://web.archive.org/web/20261116095821/https://discussions.apple.com/thread/252209292) (Apple Community, archived copy): Long thread with measured traffic, host names and mixed workaround results.
3. [Ventura newsd maxing out internet connection downloading large amounts of data](https://web.archive.org/web/20261116111855/https://discussions.apple.com/thread/254704052) (Apple Community, archived copy): Shows that users still reported heavy downloads on macOS Ventura.
4. [newsd chewing through many megabytes of downloads per second](https://web.archive.org/web/20261116101954/https://discussions.apple.com/thread/252539789) (Apple Community, archived copy): A user reports continued downloads with News sync off on every device.
5. [Monterey newsd process downloading huge amounts of data](https://web.archive.org/web/20261116112927/https://discussions.apple.com/thread/255277107) (Apple Community, archived copy): Monterey report: the process kept coming back and used up a data cap.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about newsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=newsd%3A%20&process=newsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22newsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
