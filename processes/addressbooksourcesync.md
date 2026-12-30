---
name: "AddressBookSourceSync"
summary: "Syncs Contacts with iCloud, CardDAV and Exchange servers in the background, as the logged-in user."
summary_basis: documented
path: "/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/AddressBookSourceSync.app/Contents/MacOS/AddressBookSourceSync"
kind: agent
launchd_labels: ["com.apple.AddressBook.SourceSync"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AddressBookSourceSync

Syncs Contacts with iCloud, CardDAV and Exchange servers in the background, as the logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Contacts app, iCloud Contacts, CardDAV contacts accounts, Exchange contacts, Internet Accounts settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AddressBookSourceSync](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AddressBookSourceSync%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AddressBookSourceSync%3A%20&process=AddressBookSourceSync) |

## What it does

launchd runs this AddressBook framework helper as the per-user agent com.apple.AddressBook.SourceSync; Apple's man page says it is not meant to be run directly. Its job registers Mach services for scheduled sync and push notifications, so a timer, a server push or another process probably starts a sync.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AddressBookSourceSync"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AddressBook.framework/Versions/A/Helpers/AddressBookSourceSync.app/Contents/MacOS/AddressBookSourceSync`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Contacts on this Mac stop syncing with iCloud, CardDAV and Exchange servers in both directions. (inferred)

**Supported way to turn it off.** Contacts \> Accounts, select each account that syncs contacts, then turn off Contacts.

## Why it gets busy

- Contacts sync was just turned on again. One user on macOS 14.1 saw about 98% CPU and 1.85 GB of memory. (reported)
- A sync does not settle. One user on macOS 15 saw more than 99% CPU, and Contacts was empty after killing the process. ([reported](https://web.archive.org/web/20261118142947/https://discussions.apple.com/thread/255773218), not rechecked)
- It syncs during sleep. One MacBook Pro M4 user linked this to battery drain and logged a "Contacts shared filesystem lock" power assertion. (reported)

**Normal or not?** In 2017, a Nextcloud forum user said Console should show one AddressBookSourceSync entry per sync interval for a CardDAV account.

## What you can do

- In Contacts \> Accounts, turn off Contacts for one account at a time and see if the activity stops. **Risk:** That account's contacts are unavailable on this Mac while it is off. First check that they exist on the server. ([inferred](https://support.apple.com/guide/contacts/adrb7e5aaa2a/mac))
- Export a Contacts Archive, check that your contacts appear at icloud.com, then turn iCloud Contacts off and on again to restart the sync. **Risk:** Contacts that exist only on this Mac or have not reached iCloud can be lost. Keep the archive. ([reported](https://appuals.com/fix-mac-running-slow-due-addressbooksourcesync))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, reminders.
- **Entitlements:** 12, among them private user data (3), credentials and keys (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.AddressBook.PushNotification`, `com.apple.AddressBook.PushSubscription`, `com.apple.AddressBook.ScheduledSync`, `com.apple.AddressBook.SourceSync`.
- **Network:** It connects to iCloud, CardDAV and Exchange servers, according to its man page. Its entitlements and Mach service names suggest that it also uses Apple push notifications.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.contacts.disable-remote-database-access`, `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.accounts.applicationidfrompid`, `com.apple.authkit.client.private`, `com.apple.private.accounts.allaccounts`, `com.apple.private.dark-wake-push`, `com.apple.private.iaaccounts`, `com.apple.private.screen-time`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Files

- `~/Library/Application Support/AddressBook`: The user's local Contacts data. Forum users report moving or removing this folder when sync fails; back it up first.

## Management profile keys

- `allowCloudAddressBook (com.apple.applicationaccess)`: If false, disables iCloud Contacts services. Available from macOS 10.12. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `com.apple.carddav.account`: Configures a CardDAV Contacts account, delivered on the user channel on macOS. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/carddav.md))

## launchd jobs

- `com.apple.AddressBook.SourceSync` (agent): `/System/Library/LaunchAgents/com.apple.AddressBook.SourceSync.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [High Sierra: address book does not sync](https://help.nextcloud.com/t/high-sierra-address-book-does-not-sync/23007) (Nextcloud community, 2017-11-09): Shows how to follow CardDAV sync in Console, with this process's log output.

## Not known yet

- Result of removing it

## Discuss AddressBookSourceSync

Seen it use too much CPU, or know what is missing here? [Open an issue about AddressBookSourceSync](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AddressBookSourceSync%3A%20&process=AddressBookSourceSync) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AddressBookSourceSync%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/addressbooksourcesync.md)
