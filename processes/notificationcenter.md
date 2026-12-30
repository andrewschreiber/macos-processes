---
name: "NotificationCenter"
summary: "Shows notifications and runs Notification Center, the panel with missed notifications and widgets that opens from the menu bar clock."
summary_basis: documented
path: "/System/Library/CoreServices/NotificationCenter.app/Contents/MacOS/NotificationCenter"
kind: agent
launchd_labels: ["com.apple.notificationcenterui.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NotificationCenter

Shows notifications and runs Notification Center, the panel with missed notifications and widgets that opens from the menu bar clock.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Notification Center, Notification banners and alerts, Desktop widgets, Focus and Do Not Disturb, System Settings \> Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about NotificationCenter](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NotificationCenter%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NotificationCenter%3A%20&process=NotificationCenter) |

## What it does

launchd runs it as an agent for the logged-in user and restarts it if it quits; Apple's man page says users should not run it manually. Its entitlements include widget rendering, Focus and Do Not Disturb state, and input for notification summaries.

**History.** macOS 15 moved the notification database from /private/var/folders to a group container protected by privacy prompts.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.notificationcenterui"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/NotificationCenter.app/Contents/MacOS/NotificationCenter`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 55 MB |
| CPU time, idle desktop | 2.56 s in 30 minutes, 6.98 s in the first hour after startup |
| Wakeups, idle desktop | 2367 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notifications are probably not displayed on screen. (inferred)
- The Notification Center panel probably does not open. (inferred)
- Widgets on the desktop and in Notification Center probably disappear. (inferred)

**Supported way to turn it off.** No single switch for the whole process was found. Turn off notifications per app in System Settings \> Notifications, and hide desktop widgets in System Settings \> Desktop & Dock \> Widgets.

## Why it gets busy

- Active desktop widgets: a macOS 26 user reported high CPU use. (reported)
- The widget extension of the third-party app Stats: a macOS 26.2 user reported steady high CPU use, even with no Stats widgets added. ([reported](https://github.com/exelban/stats/issues/2901))

## What you can do

- In System Settings \> Desktop & Dock \> Widgets, clear the desktop checkbox next to Show Widgets, then see if CPU use drops. **Risk:** Hides desktop widgets. ([documented](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac))
- Turn off the system widgets updates option in Stats, or quit Stats. Two users reported that one of these lowered CPU use. **Risk:** Stats widgets stop updating; quitting also removes its menu bar readings. ([reported](https://github.com/exelban/stats/issues/2901))
- If the panel is frozen, run killall NotificationCenter in Terminal; the process restarts by itself. **Risk:** Banners and widgets may vanish briefly, and the freeze can return. ([reported](https://macreports.com/what-to-do-if-notification-center-keeps-freezing-or-wont-work-on-mac/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 67, among them private user data (4), protected system storage (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.notificationcenterui.customalerts`, `com.apple.notificationcenterui.main`, `com.apple.notificationcenterui.menu`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`, `com.apple.private.iokit.batterydataprecise`, `com.apple.private.iokit.darkwake-control`

**Other:** `com.apple.Contacts.database-allow`, `com.apple.ProactiveSummarization.model-input`, `com.apple.chrono.event-service-publisher`, `com.apple.chrono.widgetRenderer`, `com.apple.chronod.toolservices`, `com.apple.chronoservices`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.extension-host.widget-extension`, `com.apple.feedbackd.remote-evaluation`, `com.apple.intents.extension.discovery`, `com.apple.linkd.registry`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.SkyLight.event.monitor`, `com.apple.private.SkyLight.systemgestures`, `com.apple.private.appintents.extension-host`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.writer`, `com.apple.private.chrono-extension-host`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.dmd.policy`, `com.apple.private.donotdisturb.auxiliary-state.modification.client-identifiers`, `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`, `com.apple.private.donotdisturb.mode.assertion.client-identifiers`, `com.apple.private.donotdisturb.mode.assertion.user-requested.client-identifiers`, `com.apple.private.donotdisturb.settings.modify.client-identifiers`, `com.apple.private.donotdisturb.settings.request.client-identifiers`, `com.apple.private.donotdisturb.settings.updates.client-identifiers`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.donotdisturb.state.updates.client-identifiers`, `com.apple.private.launchservices.allowopenwithanyhandler`, `com.apple.private.notificationcenter`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.suggestions.contacts`, `com.apple.private.usernotifications.content-extension-host`, `com.apple.private.usernotifications.forwarding`, `com.apple.private.windowmanager`, `com.apple.runningboard.assertions.chronod`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-register.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.shortcuts.background-running`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.usernotificationsvendor.listener`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.usernoted/db2/db`: Notification database, reported here since macOS 15, in a folder protected by privacy prompts. It can hold message text. The folder name points to usernoted, not to this process. ([source](https://9to5mac.com/2024/09/01/security-bite-apple-addresses-privacy-concerns-around-notification-center-database-in-macos-sequoia/))
- `/private/var/folders/.../com.apple.notificationcenter/db2/db`: Notification database before macOS 15. A 2018 analysis found that usernoted, a separate daemon, accesses it. ([source](https://objective-see.org/blog/blog_0x2E.html))

## Management profile keys

- `com.apple.notificationsettings: NotificationSettings > NotificationsEnabled`: Turns notifications on or off for the app in BundleIdentifier (macOS 10.15 or later). ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.notificationsettings.yaml))
- `com.apple.notificationsettings: NotificationSettings > ShowInNotificationCenter`: Sets whether that app's notifications show in Notification Center. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.notificationsettings.yaml))
- `com.apple.notificationsettings: NotificationSettings > AlertType`: Sets that app's alert style: 0 for none, 1 for a temporary banner, 2 for a persistent banner. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.notificationsettings.yaml))

## launchd jobs

- `com.apple.notificationcenterui.agent` (agent): `/System/Library/LaunchAgents/com.apple.notificationcenterui.plist`

## Security history

- [CVE-2025-43301](https://support.apple.com/en-ie/125111), fixed in macOS Sequoia 15.7: An app may be able to access contact info related to notifications in Notification Center. Apple names the component Notification Center, not this process.
- [CVE-2025-24142](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: An app may be able to access sensitive user data. Apple names the component Notification Center, not this process.
- [CVE-2024-44292](https://support.apple.com/121564), fixed in macOS Sequoia 15.1: An app may be able to access sensitive user data. Apple names the component Notification Center, not this process.
- [CVE-2024-44293](https://support.apple.com/121564), fixed in macOS Sequoia 15.1: A user may be able to view sensitive user information. Apple names the component Notification Center, not this process.
- [CVE-2024-40838](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: A malicious app may be able to access notifications from the user's device. Apple names the component Notification Center, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WidgetsExtension causes high CPU in NotificationCenter even with no widgets configured](https://github.com/exelban/stats/issues/2901) (GitHub, 2026-01-09): Process samples showing a layout loop, and a second user's workaround.
2. [Fix Broken Notification Center and Widgets on macOS Tahoe 26](https://envibagus.com/blog/fix-notification-center-macos) (envibagus.com, 2026-02-26): One user's case of piled-up attachments and a crashing notification daemon. The steps permanently delete notification data and may reset widgets.
3. [Security Bite: Apple addresses privacy concerns around Notification Center database in macOS Sequoia](https://9to5mac.com/2024/09/01/security-bite-apple-addresses-privacy-concerns-around-notification-center-database-in-macos-sequoia/) (9to5Mac, 2024-09-01): Explains the database contents and macOS 15 protection.
4. [Objective-See blog: message contents in the notification database](https://objective-see.org/blog/blog_0x2E.html) (Objective-See, 2018-05-08): Shows how message text stays in the database and which daemon accesses it.
5. [What to Do if Notification Center Keeps Freezing or Won't Work on Mac](https://macreports.com/what-to-do-if-notification-center-keeps-freezing-or-wont-work-on-mac/) (macReports, 2021-05-27): Names third-party window and menu bar apps users linked to freezes.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss NotificationCenter

Seen it use too much CPU, or know what is missing here? [Open an issue about NotificationCenter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NotificationCenter%3A%20&process=NotificationCenter) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NotificationCenter%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/notificationcenter.md)
