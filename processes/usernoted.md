---
name: "usernoted"
summary: "The Notification Center daemon, which provides notification services to apps and the system for each logged-in user."
summary_basis: documented
path: "/usr/sbin/usernoted"
kind: agent
launchd_labels: ["com.apple.usernoted"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usernoted

The Notification Center daemon, which provides notification services to apps and the system for each logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Notification Center, App notifications and alerts, System Settings \> Notifications, Focus and Do Not Disturb, Push notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about usernoted](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usernoted%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usernoted%3A%20&process=usernoted) |

## What it does

launchd starts it at login as a user agent, and its job registers services for app and remote (push) notifications, notification preferences and the Dock. Its entitlements also cover Do Not Disturb state and contacts, and Apple's man page says it has no options and that users should not run it manually.

**History.** macOS 15 Sequoia moved the notification database from the per-user temporary folder to the privacy-protected group container group.com.apple.usernoted. Security research from 2018 already shows usernoted using the older database.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usernoted"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/usernoted`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.5 MB |
| CPU time, idle desktop | 0.06 s in 30 minutes, 0.46 s in the first hour after startup |
| Wakeups, idle desktop | 5 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notifications would probably not be delivered or listed in Notification Center. launchd normally restarts the process after it quits. (inferred)
- Notification Center can freeze when usernoted is overloaded, according to one macOS 15.7 user. ([reported](https://talk.macpowerusers.com/t/big-problems-with-the-system-process-usernoted/42998))

**Supported way to turn it off.** No single switch for the daemon was found. Per app: System Settings \> Notifications \> Application Notifications \> select the app \> turn off Allow notifications.

## Why it gets busy

- An app has repeating scheduled notifications but denied notification permission. On macOS 26, one user traced constant high CPU to a loop computing their next delivery date. ([reported](https://talk.macpowerusers.com/t/big-problems-with-the-system-process-usernoted/42998))

**Normal or not?** One user's check: compare total CPU time (ps -o time= -p PID) twice, 10 seconds apart; almost no change means idle. In that report, a runaway usernoted was busy again within seconds of a restart, and a reboot did not help.

## What you can do

- Run: /usr/bin/log show --predicate 'process == "usernoted"' --info --last 5m. Look for one bundle ID that repeats heavily, especially with authorizationStatus: Denied. **Risk:** Read-only. Output is long and can include normal Do Not Disturb entries, so a repeated app is a lead, not proof. ([reported](https://talk.macpowerusers.com/t/big-problems-with-the-system-process-usernoted/42998))
- Remove the app that repeats in the log. One user deleted Timelines, and usernoted went idle at once, without a reboot or a database wipe. **Risk:** Loses the app and possibly its local data; export or back up first. ([reported](https://talk.macpowerusers.com/t/big-problems-with-the-system-process-usernoted/42998))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 32, among them private user data (4), protected system storage (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** 12, for example `com.apple.corespotlight.daemon.notifications`, `com.apple.usernoted.client`, `com.apple.usernoted.daemon_client`.
- **Network:** Probably receives remote notifications through Apple Push Notification service: it has the entitlement to start push connections and links ApplePushService. No source found lists the hosts it contacts itself.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.HomeKit`, `com.apple.private.security.storage.Safari`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`

**Other:** `com.apple.ProactiveSummarization.feedback`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.das.private.application.masquerade`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.biome.read-write`, `com.apple.private.corespotlight.allownotifications`, `com.apple.private.corespotlight.bundleid`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.dark-wake-push`, `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`, `com.apple.private.donotdisturb.settings.modify.client-identifiers`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.donotdisturb.state.updates.client-identifiers`, `com.apple.private.notificationcenter.preferences`, `com.apple.private.notificationcenter.server`, `com.apple.private.push-to-wake`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.suggestions.contacts`, `com.apple.private.system-banner-client`, `com.apple.security.application-groups`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.usernoted/db2/db`: SQLite notification database on macOS 15 and later, protected by privacy controls (TCC). It can hold messages from apps such as iMessage and Slack. ([source](https://9to5mac.com/2024/09/01/security-bite-apple-addresses-privacy-concerns-around-notification-center-database-in-macos-sequoia/))
- `$TMPDIR/../0/com.apple.notificationcenter/db2/db`: Older notification database location, seen in 2018 research. ([source](https://objective-see.org/blog/blog_0x2E.html))
- `~/Library/Preferences/com.apple.ncprefs.plist`: Lists which apps are set up for notifications, and their alert style. ([source](https://kb-macfor-io.pages.dev/docs/user-activity/notification-center))

## Management profile keys

- `com.apple.notificationsettings: NotificationSettings > NotificationsEnabled`: Appears in Apple's example profile next to BundleIdentifier, which names the app. The payload works on macOS 10.15 and later. ([source](https://developer.apple.com/documentation/devicemanagement/notifications.md))
- `com.apple.notificationsettings: NotificationSettings > AlertType`: Sets the app's alert style: None, Banner or Modal alert, per Apple's deployment guide. ([source](https://support.apple.com/guide/deployment/dep46b6547ba))

## launchd jobs

- `com.apple.usernoted` (agent): `/System/Library/LaunchAgents/com.apple.usernoted.plist`

## Security history

- [CVE-2024-40838](https://support.apple.com/121238), fixed in macOS Sequoia 15: A malicious app may be able to access notifications from the user's device. Apple names the component Notification Center, not this process.
- [CVE-2024-44292](https://support.apple.com/121564), fixed in macOS Sequoia 15.1: An app may be able to access sensitive user data. Apple names the component Notification Center, not this process.
- [CVE-2024-44293](https://support.apple.com/121564), fixed in macOS Sequoia 15.1: A user may be able to view sensitive user information. Apple names the component Notification Center, not this process.
- [CVE-2025-43279](https://support.apple.com/125110), fixed in macOS Tahoe 26: An app may be able to access user-sensitive data. Apple names the component Notification Center, not this process.
- [CVE-2025-43301](https://support.apple.com/125110), fixed in macOS Tahoe 26: An app may be able to access contact info related to notifications in Notification Center. Apple names the component Notification Center, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Big problems with the System Process Usernoted](https://talk.macpowerusers.com/t/big-problems-with-the-system-process-usernoted/42998) (MPU Talk, 2025-10-01): A July 2026 reply traces constant high CPU on macOS 26 to one app and shows the diagnosis.
2. [Notification Center](https://kb-macfor-io.pages.dev/docs/user-activity/notification-center) (macOS forensics knowledge base): Describes the database tables, fields and timestamp format for forensics.
3. [Security Bite: Apple addresses privacy concerns around Notification Center database in macOS Sequoia](https://9to5mac.com/2024/09/01/security-bite-apple-addresses-privacy-concerns-around-notification-center-database-in-macos-sequoia/) (9to5Mac, 2024-09-01): Explains why the database moved and what protects it now.
4. [Objective-See blog post on the macOS notification database](https://objective-see.org/blog/blog_0x2E.html) (Objective-See, 2018-05-08): Early research on usernoted opening the database and what notifications leave on disk.

## Not known yet

- Result of removing it

## Discuss usernoted

Seen it use too much CPU, or know what is missing here? [Open an issue about usernoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usernoted%3A%20&process=usernoted) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usernoted%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usernoted.md)
