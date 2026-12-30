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

| | |
|---|---|
| Kind | app extension |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Find My, Notifications, Location sharing with friends |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FindMyNotificationsService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyNotificationsService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyNotificationsService%3A%20&process=FindMyNotificationsService) |

## What it does

Its name and use of the UserNotifications framework suggest a notification service extension inside Find My, a type with no window of its own. Its entitlements cover receiving a remote notification without showing it, and Find My friendship, location and beacon services, so it can probably look up people and items for the alert text.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.FindMyNotificationsServiceExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/FindMy.app/Contents/PlugIns/FindMyNotificationsService.appex/Contents/MacOS/FindMyNotificationsService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Find My alerts may appear with their original, unprocessed content, as Apple says happens when a notification service extension does not finish in time. ([inferred](https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension.md))
- Alerts that the extension would have silenced under its entitlement may be shown. ([inferred](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.usernotifications.filtering.md))

**Supported way to turn it off.** System Settings \> Notifications \> Find My \> turn off "Allow notifications". This stops all Find My notifications on the Mac. Apple does not say whether it also keeps this process from starting.

## Why it gets busy

- Probably an arriving Find My push notification; macOS launches this type of extension on demand and limits its time to finish. ([inferred](https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension.md))

## What it can reach

- **Entitlements:** 14, among them Network and iCloud (5). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.icloud.fmfd.access`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.icloud.searchpartyd.ownersession`, `com.apple.icloud.searchpartyuseragent.beaconmanager`, `com.apple.icloud.searchpartyuseragent.ownersession`

**Other:** `com.apple.developer.usernotifications.filtering`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.communicationsfilter`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FindMyNotificationsService

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyNotificationsService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyNotificationsService%3A%20&process=FindMyNotificationsService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyNotificationsService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmynotificationsservice.md)
