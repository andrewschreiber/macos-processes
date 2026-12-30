---
name: "dataaccessd"
summary: "Syncs calendar data between your Mac and calendar servers."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DataAccess.framework/Support/dataaccessd"
kind: agent
launchd_labels: ["com.apple.dataaccess.dataaccessd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dataaccessd

Syncs calendar data between your Mac and calendar servers.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Calendar app, Calendar accounts in Internet Accounts, CalDAV calendars |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about dataaccessd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dataaccessd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dataaccessd%3A%20&process=dataaccessd) |

## What it does

This launchd agent runs as the logged-in user; Apple's man page says it has no configuration options and users should not run it manually. It registers Mach services whose names end in aps and holds an entitlement for push connections, so it can probably react to push notifications.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dataaccess.dataaccessd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DataAccess.framework/Support/dataaccessd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Calendar changes would probably stop moving between this Mac and calendar servers, in both directions. (inferred)

**Supported way to turn it off.** System Settings \> Internet Accounts \> select the account \> turn off Calendars. This works per account; no switch for the whole process is known.

## Why it gets busy

- An Apple Community thread reports extremely high CPU use by dataaccessd together with exchangesyncd, the Exchange sync process. ([reported](https://web.archive.org/web/20261116233903/https://discussions.apple.com/thread/254851476), not rechecked)
- Requests can repeat if a CalDAV server omits some account addresses. One report counted 10 PROPFIND requests per refresh on macOS 27.2.1, and 1 on 27.3 after a server update. ([reported](https://support.stalw.art/t/caldav-apple-calendar-ios-macos-sends-nx-propfind-dav-pal-and-nx-report-sync-collection-per-refresh-due-to-principal-ctag-responses/2892))
- The first sync of a new account, or a full resync of large calendars, probably causes a burst of network and disk work. (inferred)

**Normal or not?** One developer's logs showed a Google CalDAV account refreshing about every 16 to 20 minutes. When an app asked for extra refreshes, one ran, one was delayed by 5 minutes and the rest were dropped, which fits log lines saying a request is deferred or not forwarded.

## What you can do

- In System Settings \> Internet Accounts, turn off Calendars for one account at a time and see if the activity stops. **Risk:** Can remove that account's data from your apps; Apple says it may come back when you turn the feature on again. ([documented](https://support.apple.com/guide/mac-help/change-internet-accounts-settings-on-mac-mh35705/mac))
- If your Stalwart mail server gets repeated PROPFIND requests, update it to 1.3.1 or later, then turn the CalDAV account off and on again on each Mac. **Risk:** None named in the report; that account's calendars may be missing until the Mac syncs again. ([reported](https://support.stalw.art/t/caldav-apple-calendar-ios-macos-sends-nx-propfind-dav-pal-and-nx-report-sync-collection-per-refresh-due-to-principal-ctag-responses/2892))
- If only an Exchange calendar is stuck, look at exchangesyncd: one user reports that ending it helped, but ending dataaccessd did not. **Risk:** Interrupts any Exchange sync in progress. ([reported](https://gist.github.com/perryraskin/cf85f8d13faef68cbd26e2c6ca305307))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 45, among them private user data (5), credentials and keys (1), kernel and hardware (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.dataaccess.dataaccessd`, `com.apple.dataaccess.dataaccessd.aps`, `com.apple.dataaccess.dataaccessd.aps.demo`, `com.apple.dataaccess.dataaccessd.aps.dev`.
- **Network:** It connects to the calendar servers of the Mac's accounts. A server log shows CalDAV requests (PROPFIND and REPORT) with a user agent such as macOS/27.2.1 (26B131) dataaccessd.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.changeIdTrackingOverride`, `com.apple.private.calendar.dataaccessd`, `com.apple.private.calendar.syncclient`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.kernel.override-cpumon`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.networkd.set_account_identifier`, `com.apple.networkd.set_persistent`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.spi`, `com.apple.private.network.socket-delegate`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.Contacts.database-allow`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.account.publishedcalendar.fullaccess`, `com.apple.authkit.client.private`, `com.apple.chronoservices`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coretelephony.Identity.get`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.profiled-access`, `com.apple.mobile.keybagd.UserManager.logout`, `com.apple.mobilemail.mailservices`, `com.apple.private.accounts.allaccounts`, `com.apple.private.corespotlight.internal`, `com.apple.private.lockdown.finegrained-get`, `com.apple.private.lockdown.finegrained-set`, `com.apple.private.safari.offlinereadinglist`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.security.hardened-process.dyld-ro`, `com.apple.security.hardened-process.hardened-heap`, `com.apple.security.system-groups`, `com.apple.springboard.launchapplications`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.wipedevice`, `com.apple.usermanagerd.persona.fetch`, `com.apple.wifi.manager-access`

</details>

## Management profile keys

- `com.apple.caldav.account`: Adds a CalDAV calendar account for the user on a managed Mac, with host name, port, user name and SSL options. It does not turn the process off. ([source](https://support.apple.com/guide/deployment/calendar-payload-settings-depd57d3a18/web))

## launchd jobs

- `com.apple.dataaccess.dataaccessd` (agent): `/System/Library/LaunchAgents/com.apple.dataaccess.dataaccessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CalDAV: Apple Calendar (iOS/macOS) sends N× PROPFIND /dav/pal/ and N× REPORT sync-collection per refresh due to principal/ctag responses](https://support.stalw.art/t/caldav-apple-calendar-ios-macos-sends-nx-propfind-dav-pal-and-nx-report-sync-collection-per-refresh-due-to-principal-ctag-responses/2892) (Stalwart Support, 2026-12-15): Request captures explaining the repeated CalDAV traffic, with a server fix confirmed on macOS 27.3.
2. [Ask macOS to sync calendars every minute](https://github.com/stut/donotmissit/pull/15) (GitHub, 2026-11-10): Shows per-account throttling of refresh requests, with a log command to watch it. The change was not merged.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss dataaccessd

Seen it use too much CPU, or know what is missing here? [Open an issue about dataaccessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dataaccessd%3A%20&process=dataaccessd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dataaccessd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dataaccessd.md)
