---
name: "usernotificationsd"
summary: "Probably the per-user service behind the UserNotifications framework; appears to handle notification requests and settings for usernoted and other system parts."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/UserNotificationsCore.framework/Support/usernotificationsd"
kind: agent
launchd_labels: ["com.apple.usernotificationsd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usernotificationsd

Probably the per-user service behind the UserNotifications framework; appears to handle notification requests and settings for usernoted and other system parts.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Notifications in System Settings, Notification Center, App notification banners and alerts |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about usernotificationsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usernotificationsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usernotificationsd%3A%20&process=usernotificationsd) |

## What it does

This launchd agent is part of Apple's private UserNotificationsCore framework and registers services for notification settings, alert coordination, listeners and subscribers. It is separate from usernoted, which many older articles describe.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usernotificationsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserNotificationsCore.framework/Support/usernotificationsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- In an automated-test simulator, unloading the com.apple.usernotificationsd job stopped all notification banners until the next boot. This was not tested on a Mac desktop. ([reported](https://github.com/water-rs/apple-backend/pull/251))
- Apps that call the notification framework on their main thread can freeze if this process stalls, as reported on an iOS 27.0 simulator. ([reported](https://github.com/expo/exact/issues/2525))

**Supported way to turn it off.** No switch for the process is known. To stop one app's notifications: System Settings \> Notifications \> select the app \> turn off Allow notifications.

## What you can do

- If an app freezes while it posts notifications, take a sample of the app, usernoted and usernotificationsd with the sample command. In one macOS 27.2.1 case, usernoted was stuck and usernotificationsd was idle. **Risk:** Does not fix the freeze. Check sample files for app names and file paths before sharing. ([reported](https://github.com/anthropics/claude-code/issues/113437))
- In that case, the reporter cleared the freeze by ending the system contactsd, usernoted and usernotificationsd together. Restarting usernoted alone held for only about 10 minutes. **Risk:** One person's workaround, not Apple advice. Interrupts notifications and contact lookups; alerts arriving meanwhile may be missed. ([reported](https://github.com/anthropics/claude-code/issues/113437))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 55, among them private user data (2), protected system storage (1), kernel and hardware (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** 13, for example `com.apple.bulletinboard.settingspersistenceconnection`, `com.apple.private.alloy.bulletinboard-idswake`, `com.apple.private.alloy.continuity.notifications-idswake`.
- **Network:** No observed connections are documented. Its entitlements suggest it can use Apple's push notification service and device-to-device messaging (IDS), probably for remote notifications and those shared between devices.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.icons_for_prompts`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`

**Other:** `application-identifier`, `com.apple.DeviceAccess`, `com.apple.DeviceAccess.private`, `com.apple.UserNotifications.RemoteNotifications.Replicator`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.assistant.settings`, `com.apple.bulletinboard.observer`, `com.apple.bulletinboard.settings`, `com.apple.chrono.accessoryLiveActivities.app.tool`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.corerecents`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.launchservices.allowedtolaunchinothersessions`, `com.apple.private.memorystatus`, `com.apple.private.notificationcenter.preferences`, `com.apple.private.replicator.controller`, `com.apple.private.replicator.dataProvider`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sharing.unlock-manager`, `com.apple.private.usernotifications.accessory.host`, `com.apple.private.usernotifications.forwarding`, `com.apple.private.usernotifications.settings`, `com.apple.private.usernotifications.systemservice`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.read-any-bundle`, `com.apple.security.ts.tmpdir`, `com.apple.sharing.CoordinatedAlerts`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `nano-preferences-read-write`, `platform-application`

</details>

## Management profile keys

- `com.apple.notificationsettings: NotificationSettings > NotificationsEnabled`: com.apple.notificationsettings configures notifications from macOS 10.15. Apple's example sets NotificationSettings \> NotificationsEnabled to false for the app in BundleIdentifier. The page does not mention this process. ([source](https://developer.apple.com/documentation/devicemanagement/notifications.md))

## launchd jobs

- `com.apple.usernotificationsd` (agent): `/System/Library/LaunchAgents/com.apple.usernotificationsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Claude Desktop 18.21953.0 (macOS 27.2): main thread still deadlocks on synchronous UNUserNotificationCenter XPC](https://github.com/anthropics/claude-code/issues/113437) (GitHub, 2026-12-02): Samples and logs of usernoted, usernotificationsd and contactsd when notifications hang.
2. [Apple: @exact/notifications calls UNUserNotificationCenter on the main thread, so a stalled usernotificationsd freezes the app](https://github.com/expo/exact/issues/2525) (GitHub, 2026-12-01): For developers: why blocking notification calls freeze an app, reproduced on an iOS 27.0 simulator.
3. [ci(e2e): stop the simulator delivering notifications during captures](https://github.com/water-rs/apple-backend/pull/251) (GitHub, 2026-09-18): Shows the effect of unloading the job in a test simulator.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss usernotificationsd

Seen it use too much CPU, or know what is missing here? [Open an issue about usernotificationsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usernotificationsd%3A%20&process=usernotificationsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usernotificationsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usernotificationsd.md)
