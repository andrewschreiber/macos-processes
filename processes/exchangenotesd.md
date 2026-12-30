---
name: "exchangenotesd"
summary: "Probably syncs notes between Apple's Notes app and Microsoft Exchange accounts with Notes turned on."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ExchangeNotes.framework/Versions/Current/exchangenotesd"
kind: agent
launchd_labels: ["com.apple.notes.exchangenotesd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# exchangenotesd

Probably syncs notes between Apple's Notes app and Microsoft Exchange accounts with Notes turned on.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Notes app, Microsoft Exchange accounts, System Settings \> Internet Accounts |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about exchangenotesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22exchangenotesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=exchangenotesd%3A%20&process=exchangenotesd) |

## What it does

It is a sandboxed launchd agent that runs as the logged-in user, has entitlements for Notes storage and the Mac's accounts, and links Apple's private Notes frameworks and Core Data. Apple has no man page for it, so its exact job is inferred from these facts and user reports.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.notes.exchangenotesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ExchangeNotes.framework/Versions/Current/exchangenotesd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Exchange notes would probably stop syncing with Notes on this Mac. (inferred)

**Supported way to turn it off.** Notes \> Accounts, select the Exchange account, then turn off Notes.

## Why it gets busy

- With an Exchange account set up, a user on macOS Sonoma 14.0 reported excessive CPU use by exchangenotesd and exchangesyncd. No cause was confirmed. ([reported](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926), not rechecked)

## What you can do

- Turn off Notes for the Exchange account. A user in the Sonoma thread said turning off contacts and notes syncing helped with the high CPU use. **Risk:** The account's notes are unavailable on this Mac while Notes is off. ([reported](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926), not rechecked)
- Remove the Exchange account from the Mac. A user reported that the high CPU use stopped after this. **Risk:** Deletes the account's notes from this Mac, and its mail, calendars and contacts can also go. Check first that the notes exist on the server. ([reported](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926), not rechecked)
- If Exchange notes stopped syncing or sign-in fails since October 2026, ask the Exchange administrator to confirm that EWS is enabled and Apple Internet Accounts is on its allow list. **Risk:** Affects the whole organization; only an administrator can do it. ([documented](https://support.apple.com/en-ca/149092))

## What it can reach

- **Entitlements:** 10, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.notes.exchangenotesd`.
- **Network:** Probably involves the Exchange server of each account that has Notes turned on. Apple said in October 2026 that Notes and its other Exchange apps would move from Exchange Web Services to Microsoft's Graph API in a later macOS 27 update. No source confirms which connections this process makes itself.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Notes`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Management profile keys

- `NotesServiceActive (com.apple.configuration.account.exchange)`: If true, activates Notes for the managed Exchange account, from macOS 13. The related LockNotesService key is not supported on macOS. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/account.exchange.yaml))

## launchd jobs

- `com.apple.notes.exchangenotesd` (agent): `/System/Library/LaunchAgents/com.apple.notes.exchangenotesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Excessive CPU usage by exchangenotesd and exchangesyncd](https://web.archive.org/web/20261116230410/https://discussions.apple.com/thread/255168926) (Apple Community, archived copy): Sonoma users compare turning off Notes sync, ending the processes and removing the account.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss exchangenotesd

Seen it use too much CPU, or know what is missing here? [Open an issue about exchangenotesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=exchangenotesd%3A%20&process=exchangenotesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22exchangenotesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/exchangenotesd.md)
