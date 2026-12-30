---
name: "FindMyNotificationsService"
summary: "Probably prepares incoming Find My alerts about people, devices and items before they appear, and can hold one back."
summary_basis: inferred
path: "/System/Applications/FindMy.app/Contents/PlugIns/FindMyNotificationsService.appex/Contents/MacOS/FindMyNotificationsService"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FindMyNotificationsService

Probably prepares incoming Find My alerts about people, devices and items before they appear, and can hold one back.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/findmynotificationsservice)

## Why it gets busy

- Probably an arriving Find My push notification; macOS launches this type of extension on demand and limits its time to finish. ([developer.apple.com](https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension.md), inferred)

## Is FindMyNotificationsService a virus?

The genuine FindMyNotificationsService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.FindMyNotificationsServiceExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/FindMy.app/Contents/PlugIns/FindMyNotificationsService.appex/Contents/MacOS/FindMyNotificationsService`.

## Can I disable FindMyNotificationsService?

- Find My alerts may appear with their original, unprocessed content, as Apple says happens when a notification service extension does not finish in time. ([developer.apple.com](https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension.md), inferred)
- Alerts that the extension would have silenced under its entitlement may be shown. ([developer.apple.com](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.usernotifications.filtering.md), inferred)

**Supported way to turn it off.** System Settings \> Notifications \> Find My \> turn off "Allow notifications". This stops all Find My notifications on the Mac. Apple does not say whether it also keeps this process from starting.

## What does FindMyNotificationsService do?

Its name and use of the UserNotifications framework suggest a notification service extension inside Find My, a type with no window of its own. Its entitlements cover receiving a remote notification without showing it, and Find My friendship, location and beacon services, so it can probably look up people and items for the alert text.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Find My, Notifications, Location sharing with friends.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 14, among them Network and iCloud (5). They show what it may do, not what it does.

<details><summary>All 14 entitlements</summary>

**Network and iCloud**

- `com.apple.icloud.fmfd.access`
- `com.apple.icloud.searchpartyd.beaconmanager`
- `com.apple.icloud.searchpartyd.ownersession`
- `com.apple.icloud.searchpartyuseragent.beaconmanager`
- `com.apple.icloud.searchpartyuseragent.ownersession`

**Other**

- `com.apple.developer.usernotifications.filtering`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.communicationsfilter`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FindMyNotificationsService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyNotificationsService%3A%20&process=FindMyNotificationsService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyNotificationsService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
