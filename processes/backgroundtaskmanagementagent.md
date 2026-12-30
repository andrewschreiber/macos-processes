---
name: "BackgroundTaskManagementAgent"
summary: "Notifies each logged-in user, through a per-user copy, when software adds login items or other background tasks."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Support/BackgroundTaskManagementAgent.app/Contents/MacOS/BackgroundTaskManagementAgent"
kind: agent
launchd_labels: ["com.apple.backgroundtaskmanagement.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BackgroundTaskManagementAgent

Notifies each logged-in user, through a per-user copy, when software adds login items or other background tasks.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Login Items in System Settings \> General, Background item notifications, Managed Login Items from device management |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about BackgroundTaskManagementAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BackgroundTaskManagementAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BackgroundTaskManagementAgent%3A%20&process=BackgroundTaskManagementAgent) |

## What it does

Its man page says it covers Login Items in System Settings, items installed with SMAppService or SMLoginItemSetEnabled(), and items from managed device profiles. launchd starts it, not the user, and its job registers the notification service com.apple.BTMNotificationAgent, the identifier Mac admins use in notification profiles.

**History.** The man page is dated February 14, 2022. Apple's guide describes the new login item framework for macOS 13 or later. From macOS 26, users may also be asked about background tasks that stay active after an app quits.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.backgroundtaskmanagement.agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Support/BackgroundTaskManagementAgent.app/Contents/MacOS/BackgroundTaskManagementAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Users would probably not see notices about new login items and background tasks. (inferred)

## Why it gets busy

- An organization's managed login items, launch agents or launch daemons are installed. ([documented](https://support.apple.com/guide/deployment/depdca572563))
- An app upgrade changes a background item's executable or property list. One developer saw a new notice at the next login on macOS 15. ([reported](https://github.com/ma-chisuke/nyaawn/issues/13))

**Normal or not?** On a managed Mac, items that match a rule share one notification. Apple says repeats are then held back for 24 hours, or for a day or a week if snoozed.

## What you can do

- To find the item behind a notice, run sfltool dumpbtm in Terminal. It prints the status of login and background items. **Risk:** Only prints information. ([documented](https://support.apple.com/guide/deployment/depdca572563))
- To reset login and background item data, for example between tests, run sfltool resetbtm, then restart as Apple recommends. **Risk:** You may have to add or approve items again. ([documented](https://support.apple.com/guide/deployment/depdca572563))
- On managed Macs, silence the notices with a Notifications profile for com.apple.btmnotificationagent. **Risk:** Silences notices for all background items, not only approved ones, so users lose a warning about unwanted software. It does not approve or block any item. ([reported](https://kb.filewave.com/books/profiles-apple/page/background-login-items-notification-suppression-macos-ventura))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 9, among them private user data (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.backgroundtaskmanagement.notifications`, `com.apple.backgroundtaskmanagementagent`, `com.apple.usernotifications.delegate.com.apple.BTMNotificationAgent`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`

**Other:** `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.private.backgroundtaskmanagement.responses`, `com.apple.private.coreservices.canaccessanysharedfilelist`, `com.apple.private.security.signal-exempt`, `com.apple.private.sharedfilelist.AllowRestrictedItemPropertyUpdates`, `com.apple.private.usernotifications.bundle-identifiers`

</details>

## Files

- `/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Versions/A/Resources/attributions.plist`: Holds details of known third-party helpers; part of the same framework, not the agent's own data. ([source](https://eclecticlight.co/2025/12/03/manage-login-and-background-items/))

## Management profile keys

- `com.apple.servicemanagement: Rules (RuleType, RuleValue, Comment)`: Automatically enables and allows login and background items matching a rule by bundle identifier, label or team identifier. Needs macOS 13 or later and user-approved device management. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/servicemanagementmanagedloginitems.md))

## launchd jobs

- `com.apple.backgroundtaskmanagement.agent` (agent): `/System/Library/LaunchAgents/com.apple.backgroundtaskmanagement.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Manage login items and background tasks on Mac](https://support.apple.com/guide/deployment/depdca572563) (Apple Platform Deployment): Apple's admin reference: managed rules, notification timing, sfltool commands and log filters.
2. [Verify that the app starts after a logout and login](https://github.com/ma-chisuke/nyaawn/issues/13) (GitHub, 2026-12-20): For developers: log lines showing why an upgraded launch agent triggers the notice again.
3. [Manage login and background items](https://eclecticlight.co/2025/12/03/manage-login-and-background-items/) (The Eclectic Light Company, 2025-12-03): How to read a dumpbtm listing, including whether the user was notified, and what a reset leaves behind.
4. [Login Items Added in Ventura](https://community.jamf.com/general-discussions-2/login-items-added-in-ventura-28019/index4.html) (Jamf Nation, 2022): Admins compare profiles that silence notices during enrollment, and what still gets through.
5. [Background Login Items Notification Suppression (macOS Ventura+)](https://kb.filewave.com/books/profiles-apple/page/background-login-items-notification-suppression-macos-ventura) (FileWave Knowledge Base): Example profile that silences the notices, with clear limits on what it does.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss BackgroundTaskManagementAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about BackgroundTaskManagementAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BackgroundTaskManagementAgent%3A%20&process=BackgroundTaskManagementAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BackgroundTaskManagementAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/backgroundtaskmanagementagent.md)
