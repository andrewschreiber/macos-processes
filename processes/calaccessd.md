---
name: "calaccessd"
summary: "Coordinates calendar data access for the system and apps, and posts calendar notifications."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CalendarDaemon.framework/Support/calaccessd"
kind: agent
launchd_labels: ["com.apple.calaccessd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# calaccessd

Coordinates calendar data access for the system and apps, and posts calendar notifications.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/calaccessd)

## Why is calaccessd using so much CPU?

- An Exchange sync problem. A Ventura user reported exchangesyncd and calaccessd looping with more than 25% CPU time. ([mjtsai.com](https://mjtsai.com/blog/2022/12/27/ventura-issues/), reported)
- A third-party app that keeps requesting calendar access. A MacCalendar user on a macOS 27 beta saw ongoing calaccessd activity with high tccd CPU use. ([github.com](https://github.com/bylinxx/MacCalendar/issues/57), reported)
- Outlook accounts in Calendar on Sequoia. A user reported excessive CPU and memory use. ([discussions.apple.com](https://web.archive.org/web/20261118142606/https://discussions.apple.com/thread/255768907), reported, not rechecked)

**Normal or not?** On one Mac with macOS 27.0.1, a software developer measured well under a second of CPU time per day. Extra copies appeared while iOS simulators were running, because each simulator runtime has its own copy.

## What you can do

- If an Exchange calendar stops updating, turn that account off and on again in System Settings \> Internet Accounts. One user got all events back this way after restarting calaccessd did not help. **Risk:** Can remove the account's data from your apps; unsynced events may be lost. ([techcommunity.microsoft.com](https://techcommunity.microsoft.com/discussions/outlookgeneral/re-some-events-not-syncing-with-all-apps/4428660), reported)
- Turning off Calendar for one account at a time in System Settings \> Internet Accounts may show which account causes the load. Watch calaccessd in Activity Monitor. **Risk:** Apple warns this can remove data stored in your apps; it may return when you turn the feature on again. ([support.apple.com](https://support.apple.com/en-my/guide/mac-help/mh35705/mac), inferred)
- If the load began with a third-party calendar app, updating or quitting it may help. **Risk:** While closed, the app stops showing or changing events. ([github.com](https://github.com/bylinxx/MacCalendar/issues/57), inferred)

## Is calaccessd a virus?

The genuine calaccessd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.calaccessd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CalendarDaemon.framework/Support/calaccessd`.

## Can I disable calaccessd?

- Coordinated calendar data access and calendar notifications. (documented)
- Calendar access in EventKit apps. One app that could not reach the service logged a calaccessd connection error, and its access request failed. ([developer.apple.com](https://developer.apple.com/forums/thread/745752), reported, not rechecked)

**Supported way to turn it off.** None for the process itself. To stop calendar sync for an account: System Settings \> Internet Accounts \> select the account \> turn off Calendar.

## What does calaccessd do?

This per-user launchd agent also registers the Mach service com.apple.CalendarAgent, so logs can show either name, and services for Spotlight and Calendar notifications. Apple's man page says it has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** Calendar app, Calendar notifications, Apps that ask for access to your calendars, Calendar accounts in Internet Accounts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.45 s in the first hour after startup |
| Wakeups, idle desktop | 5 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars, reminders.
- **Entitlements:** 57, among them private user data (14), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.CalendarAgent`, `com.apple.CalendarExtensionSupport`, `com.apple.calaccessd.xpc`, `com.apple.corespotlight.daemon.calendar`, `com.apple.usernotifications.delegate.com.apple.iCal`.
- **Network:** A developer reports a persistent calendar sync connection and Wi-Fi link monitoring on macOS 27.0.1. No Apple page listing its hosts was found.

<details><summary>All 57 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-birthday-modification`
- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.calendar.calaccessd`
- `com.apple.private.calendar.changeIdTrackingOverride`
- `com.apple.private.calendar.custom-database-path`
- `com.apple.private.calendar.daemon.access-level.testing`
- `com.apple.private.calendar.truthFilesMigrator`
- `com.apple.private.calendar.usesInProcessEventStores`
- `com.apple.private.calendar.watchos-mutable-database`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.location`

**Credentials and keys**

- `keychain-access-groups`

**Other**

- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.account.publishedcalendar.fullaccess`
- `com.apple.application-identifier`
- `com.apple.backboardd.launchapplications`
- `com.apple.bulletinboard.dataprovider`
- `com.apple.chronoservices`
- `com.apple.communicationtrustd`
- `com.apple.frontboard.app-badge-value-access`
- `com.apple.frontboard.disable-watchdog`
- `com.apple.geoservices.navd.clientIdentifier`
- `com.apple.geoservices.navd.routehypothesis`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.notificationcenter.widgetcontrollerhascontent`
- `com.apple.private.MobileContainerManager.unrestrictedPersona`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.exchangesyncd`
- `com.apple.private.mailservice.delivery`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.personas.propagate`
- `com.apple.private.remindd`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.suggestions.events`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.files.bookmarks.document-scope`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.containment.ipc`
- `com.apple.security.hardened-process.dyld-ro`
- `com.apple.security.hardened-process.hardened-heap`
- `com.apple.security.system-groups`
- `com.apple.springboard.shortcutitems.fullaccess`
- `com.apple.symptom_diagnostics.report`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.wifi.manager-access`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.calendar`: Holds the calendar store, according to a developer's guide. A plain ls in Terminal reports Operation not permitted. ([source](https://www.ribbonmac.com/guides/calaccessd-mac))

## Management profile keys

- `allowCloudCalendar`: In the Restrictions payload, false disables iCloud Calendar services. Requires macOS 10.12 or later. ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.calaccessd` (agent): `/System/Library/LaunchAgents/com.apple.calaccessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Issue \#2: calendar access fails on macOS](https://github.com/usetrmnl/trmnl-companion/issues/2) (github.com, 2026-07-17): For developers: a log shows how a missing calendar entitlement makes access fail. The maintainer reports a fix.
2. [What Is calaccessd on Mac? The Calendar Data Daemon](https://www.ribbonmac.com/guides/calaccessd-mac) (ribbonmac.com, 2026-11-18): Measurements from one Mac on macOS 27.0.1, with notes on dataaccessd, sleep delays and simulator copies.
3. [MacCalendar repeatedly requests calendar permission, causing high tccd CPU use and battery drain (in Chinese)](https://github.com/bylinxx/MacCalendar/issues/57) (github.com, 2026-09-17): Logs of an app repeating calendar access requests on a macOS 27 beta.
4. [Permission issue accessing Reminders through EventKit in MacOS app](https://developer.apple.com/forums/thread/745752) (developer.apple.com, 2024-02): Shows the calaccessd sandbox error on macOS 14.2.1 and the App Sandbox setting that solved it for the poster.
5. [Re: Some events not syncing with all apps](https://techcommunity.microsoft.com/discussions/outlookgeneral/re-some-events-not-syncing-with-all-apps/4428660) (techcommunity.microsoft.com, 2025-06-30): A user reports which of several steps restored missing Exchange events.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about calaccessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=calaccessd%3A%20&process=calaccessd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22calaccessd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
