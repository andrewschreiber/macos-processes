---
name: "contactsd"
summary: "Manages the Mac's contacts database, serves it to apps through Apple's Contacts API and does background maintenance."
summary_basis: documented
path: "/System/Library/Frameworks/Contacts.framework/Support/contactsd"
kind: agent
launchd_labels: ["com.apple.contactsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# contactsd

Manages the Mac's contacts database, serves it to apps through Apple's Contacts API and does background maintenance.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contacts app, Third-party apps that ask for access to your contacts, Internet Accounts with Contacts turned on (iCloud, Google, Exchange, CardDAV) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about contactsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contactsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contactsd%3A%20&process=contactsd) |

## What it does

A launchd agent inside Contacts.framework, it runs as the logged-in user, offers services for contact storage, contact providers and account caching, and has entitlements that include access to all accounts, Spotlight internals and privacy (TCC) checks. Apple's man page says it is not meant to be started by hand.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.contactsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Contacts.framework/Support/contactsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.47 s in the first hour after startup |
| Wakeups, idle desktop | 4 in 30 minutes |
| Started by launchd | 18 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use the Contacts API would probably fail to read or save contacts. (inferred)
- Database maintenance would probably stop. (inferred)

**Supported way to turn it off.** System Settings \> Internet Accounts \> select an account \> Contacts. This stops contacts for that account only, not contactsd.

## Why it gets busy

- An Office 365 (Exchange) account with Contacts sync. A developer reported a lasting CPU loop in contactsd and AddressBookManager on macOS 26.1. ([reported](https://developer.apple.com/forums/thread/809986))
- A very large address book: one user with 9,779 entries reported high CPU use and a hanging Contacts app. ([reported](https://gist.github.com/mcculley/62704c36351fd5d8f67c5299a245279e))
- Contact lists that sync with an account: users reported very high CPU and memory use after upgrading to macOS Ventura. ([reported](https://web.archive.org/web/20261116091246/https://discussions.apple.com/thread/254322136), not rechecked)

## What you can do

- In Contacts, choose Contacts \> Accounts, turn off Contacts for one account and watch contactsd in Activity Monitor. Repeat with each account to find the cause. **Risk:** That account's contacts are unavailable on this Mac while off. Check first that they exist on the server. ([reported](https://web.archive.org/web/20261116091246/https://discussions.apple.com/thread/254322136), not rechecked)
- If an Exchange account is the cause, turn off only its Contacts in Internet Accounts and leave its other services on. **Risk:** Exchange contacts no longer appear in Contacts or in apps that read contacts through macOS. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 25, among them private user data (7), protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.AddressBook.ContactsAccountsService`, `com.apple.askto.client.com.apple.contacts.commlimits`, `com.apple.contacts.account-caching`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contacts.disable-remote-database-access`, `com.apple.private.contacts.provider-host`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.get-identity-for-credential`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.MessagesMetaData`

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.appleaccount.identity.write`, `com.apple.asktod`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.extensionkit.extension-management`, `com.apple.private.imcore.imagent`, `com.apple.private.security.restricted-application-groups`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`

</details>

## Files

- `~/Library/Application Support/AddressBook`: Local contacts database. The main file has a version number in its name, such as AddressBook-v22.abcddb. ([source](https://appleinsider.com/inside/macos/tips/how-to-back-up-your-macs-contacts-in-macos))

## Management profile keys

- `com.apple.carddav.account`: Sets up a CardDAV Contacts account for a macOS user. ([source](https://developer.apple.com/documentation/devicemanagement/carddav.md))

## launchd jobs

- `com.apple.contactsd` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.contactsd.plist`

## Security history

- [CVE-2026-64734](https://support.apple.com/en-us/128071), fixed in macOS Sequoia 15.7.8: Processing a maliciously crafted contact may leak sensitive data. Apple names the component Contacts, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Contacts Framework CPU Loop (M1 Max / Exchange)](https://developer.apple.com/forums/thread/809986) (Apple Developer Forums): A developer's report of the Office 365 CPU loop on macOS 26.1.
2. [contactsd causing high CPU and memory usage](https://web.archive.org/web/20261116091246/https://discussions.apple.com/thread/254322136) (Apple Community, archived copy): A long thread on the load after the Ventura upgrade, with users' account sync tests.
3. [Script that pauses contactsd while Contacts is in front](https://gist.github.com/mcculley/62704c36351fd5d8f67c5299a245279e) (GitHub Gist, 2022-11-18): Describes the effect of a very large address book. The script freezes the process, so treat it as background reading.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss contactsd

Seen it use too much CPU, or know what is missing here? [Open an issue about contactsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contactsd%3A%20&process=contactsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contactsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/contactsd.md)
