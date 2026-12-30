---
name: "AddressBookManager"
summary: "Probably a background helper for the Contacts database, part of Apple's older AddressBook framework, launched when the contacts service asks."
summary_basis: inferred
path: "/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/AddressBookManager.app/Contents/MacOS/AddressBookManager"
kind: agent
launchd_labels: ["com.apple.AddressBook.abd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AddressBookManager

Probably a background helper for the Contacts database, part of Apple's older AddressBook framework, launched when the contacts service asks.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contacts app, Contacts accounts in Internet Accounts (iCloud, Google, Exchange, CardDAV) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AddressBookManager](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AddressBookManager%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AddressBookManager%3A%20&process=AddressBookManager) |

## What it does

This launchd agent runs as the logged-in user and offers one Mach service, com.apple.AddressBook.abd; Apple has no man page for it, and its exact job is not documented. In one user's macOS 27 log analysis, contactsd looked up that service, then launchd started AddressBookManager, which opened every contacts source on the Mac and ran for about 250 ms per launch.

**History.** A user report names it on macOS Sierra 10.12.1, so it is at least that old. Apple tells developers to use Contacts instead of the AddressBook framework in macOS 10.11 and later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AddressBook.abd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/AddressBookManager.app/Contents/MacOS/AddressBookManager`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 9 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** None for the process itself. To stop contact sync for one account: System Settings \> Internet Accounts \> select the account \> turn off Contacts.

## Why it gets busy

- A contactsd change-history loop on CardDAV accounts with contact groups. One user logged 55 launches in 4 hours on macOS 27. ([reported](https://github.com/jizhi0v0/macos27-beta-issues/issues/18))
- An Exchange or Office 365 account with Contacts turned on. A user on macOS 26.1 reported repeated CPU spikes, also in contactsd. ([reported](https://developer.apple.com/forums/thread/809986), not rechecked)
- Google contact sync. A user on macOS Sierra 10.12.1 saw regular CPU bursts until the sync was stopped. (reported)

## What you can do

- Find the account that triggers it: in System Settings \> Internet Accounts, turn off Contacts for one account at a time and watch whether the CPU use stops. **Risk:** Apple warns this can remove data stored in your apps; it may return when you turn the feature on again. ([inferred](https://support.apple.com/guide/mac-help/add-your-email-and-other-accounts-mh35565/mac))
- Move ~/Library/Application Support/AddressBook elsewhere and let the accounts download again. One user's hourly sync fell from about 30 seconds to under 12, but leftover records began to return within hours. **Risk:** Contacts stored only on this Mac probably do not download again. The source does not cover this. Export and back up all contacts first, and keep the moved folder. ([reported](https://github.com/jizhi0v0/macos27-beta-issues/issues/18))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 3, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.AddressBook.abd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Other:** `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Files

- `~/Library/Application Support/AddressBook`: Local contacts data for the accounts on this Mac. ([source](https://github.com/jizhi0v0/macos27-beta-issues/issues/18))

## launchd jobs

- `com.apple.AddressBook.abd` (agent): `/System/Library/LaunchAgents/com.apple.AddressBook.abd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [contactsd self-sustaining change-history loop on CardDAV collection-groups: ~143% CPU bursts, 840k log lines / 4h, no third-party app involved](https://github.com/jizhi0v0/macos27-beta-issues/issues/18) (GitHub, 2026-07-16): Log analysis of the contactsd loop, with affected builds and a partial workaround.
2. [Contacts Framework CPU Loop (M1 Max / Exchange)](https://developer.apple.com/forums/thread/809986) (Apple Developer Forums): CPU loop with an Exchange account on macOS 26.1, even with an empty contacts folder.

## Not known yet

- Result of removing it
- What stops working without it
- How to tell normal work from a problem
- What it connects to

## Discuss AddressBookManager

Seen it use too much CPU, or know what is missing here? [Open an issue about AddressBookManager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AddressBookManager%3A%20&process=AddressBookManager) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AddressBookManager%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/addressbookmanager.md)
