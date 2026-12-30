---
name: "exchangesyncd"
summary: "Syncs Microsoft Exchange and Microsoft 365 accounts set up in macOS; user reports tie it mainly to calendar sync."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/ExchangeSync.framework/Versions/Current/exchangesyncd"
kind: agent
launchd_labels: ["com.apple.exchange.exchangesyncd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# exchangesyncd

Syncs Microsoft Exchange and Microsoft 365 accounts set up in macOS; user reports tie it mainly to calendar sync.

macOS 13 to 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/exchangesyncd)

## Why is exchangesyncd using so much CPU?

- Exchange calendar sync: a user on macOS 13.4.1 saw memory grow by up to 50 GB in 24 hours, until calendar sync was turned off for the account. ([discussions.apple.com](https://web.archive.org/web/20261114233317/https://discussions.apple.com/thread/255019683), reported, not rechecked)
- Exchange and Hotmail accounts on macOS 14.0: a user saw high CPU use with exchangenotesd, which dropped after the accounts were deleted. ([discussions.apple.com](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926), reported, not rechecked)

## What you can do

- If sync or sign-in stopped in or after October 2026, ask the Exchange administrator to check that EWS is enabled and Apple Internet Accounts is on its allow list. **Risk:** Administrator only. Microsoft says turning EWS back on works only until April 2027. ([support.apple.com](https://support.apple.com/en-gb/149092), documented)
- In System Settings \> Internet Accounts, select the Exchange account, turn Calendars off, wait a moment, then turn it on again. One user had to repeat this a few times. **Risk:** Exchange calendars can disappear from the Mac and may not return until the step is repeated. The same user later saw them disappear again. ([notes.max.engineer](https://notes.max.engineer/microsoft-exchange-calendars-refuse-to-sync-on-macos-sequoia), reported)
- If the calendar is stuck on old events, run: killall exchangesyncd. **Risk:** May interrupt a sync in progress. The author says the process can get stuck again later. ([gist.github.com](https://gist.github.com/perryraskin/cf85f8d13faef68cbd26e2c6ca305307), reported)
- For memory growth, turn off only Calendars for the Exchange account. **Risk:** Exchange calendars disappear from the Mac while this is off. Local calendar data for the account can be removed. ([discussions.apple.com](https://web.archive.org/web/20261114233317/https://discussions.apple.com/thread/255019683), reported, not rechecked)

## Is exchangesyncd a virus?

The genuine exchangesyncd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.exchangesyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ExchangeSync.framework/Versions/Current/exchangesyncd`.

## Can I disable exchangesyncd?

- Users report that when the process hangs, Calendar can miss new, changed and canceled Exchange events and keep showing old ones. ([gist.github.com](https://gist.github.com/perryraskin/cf85f8d13faef68cbd26e2c6ca305307), reported)
- Push notifications for Exchange changes probably stop, because its launchd job registers a push handler. (inferred)

**Supported way to turn it off.** System Settings \> Internet Accounts \> the Exchange account: turn off single features such as Calendars, or choose Delete Account. This can remove data stored in the apps.

## What does exchangesyncd do?

This launchd agent in Apple's private ExchangeSync framework runs as the logged-in user, and launchd restarts it after it is quit. Its entitlements cover accounts, push notifications, a calendar sync client and a link to the Notes helper exchangenotesd; Apple has no man page for it.

**Starts.** Restarted under conditions.

**Connected with.** Calendar with an Exchange or Microsoft 365 account, Exchange accounts in System Settings \> Internet Accounts, Notes with an Exchange account (suggested by an entitlement).

**History.** Microsoft began ending Exchange Web Services in Exchange Online in October 2026. Apple says it is working with Microsoft to move Mail, Calendar, Contacts, Notes and Reminders to the Graph API in a future macOS 27 update.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 23, among them private user data (2), protected system storage (2), credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.exchangesyncd.push.handler`, `com.apple.exchange.exchangesyncd`.
- **Network:** Probably connects to each account's Exchange or Microsoft 365 server. Its launchd job and entitlements also show use of the Apple Push Notification service.

<details><summary>All 23 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.syncclient`
- `com.apple.private.tcc.allow.overridable`

**Protected system storage**

- `com.apple.private.security.storage.ExchangeSync`
- `com.apple.rootless.storage.ExchangeSync`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.aps-environment`
- `com.apple.private.aps-connection-initiate`

**Other**

- `application-identifier`
- `com.apple.analyticsd`
- `com.apple.application-identifier`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.notes.exchangenotesd`
- `com.apple.private.persona.read`
- `com.apple.private.persona.write`
- `com.apple.private.personas.propagate`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.bookmarks.document-scope`
- `com.apple.usermanagerd.persona.create`
- `com.apple.usermanagerd.persona.delete`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.fetchbundle`

</details>

## Management profile keys

- `com.apple.ews.account (ExchangeWebServices payload)`: Sets up an Exchange Web Services account, the kind this process syncs, for a macOS user on the user channel. Apple's page does not name the process. ([source](https://developer.apple.com/documentation/devicemanagement/exchangewebservices.md))

## launchd jobs

- `com.apple.exchange.exchangesyncd` (agent): `/System/Library/LaunchAgents/com.apple.exchange.exchangesyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS Calendar not syncing with Outlook/Exchange (stuck on old events) — fix for the wedged exchangesyncd daemon](https://gist.github.com/perryraskin/cf85f8d13faef68cbd26e2c6ca305307) (GitHub Gist, 2026-07-17): Lists stuck-sync symptoms and steps that did not help. The author's version label is unclear.
2. [exchangesyncd process RAM leak - sync process with Microsoft 365, Office, Exchange](https://web.archive.org/web/20261114233317/https://discussions.apple.com/thread/255019683) (Apple Community, archived copy): A user narrows the macOS 13.4.1 memory growth to calendar sync of one Exchange account.
3. [Excessive CPU usage by exchangenotesd and exchangesyncd](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926) (Apple Community, archived copy): Unanswered macOS 14.0 report of high CPU use shared with the Notes helper.
4. [Microsoft Exchange Calendars Refuse to Sync on MacOS Sequoia](https://notes.max.engineer/microsoft-exchange-calendars-refuse-to-sync-on-macos-sequoia) (Max's Notes, 2025-03-05): First-hand account of switching Calendars off and on, including when the calendars vanish.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about exchangesyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=exchangesyncd%3A%20&process=exchangesyncd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22exchangesyncd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
