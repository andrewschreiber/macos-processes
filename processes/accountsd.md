---
name: "accountsd"
summary: "Probably manages your Mac's system database of accounts, such as iCloud, mail and calendar, and controls apps' access to it."
summary_basis: inferred
path: "/System/Library/Frameworks/Accounts.framework/Versions/A/Support/accountsd"
kind: agent
launchd_labels: ["com.apple.accountsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# accountsd

Probably manages your Mac's system database of accounts, such as iCloud, mail and calendar, and controls apps' access to it.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/accountsd)

## Why is accountsd using so much CPU?

- On macOS Catalina 10.15.7 (2020), many users reported very high CPU use. The article found no confirmed cause and no acknowledgment from Apple. ([macrumors.com](https://www.macrumors.com/guide/accountsd), reported)
- On Catalina, it seemed to occur only with iCloud Drive, Mail, Calendar or Internet Accounts in use. ([mrmacintosh.com](https://mrmacintosh.com/catalina-10-15-7-update-accountsd-using-400-if-using-icloud-mail/), reported)

## What you can do

- In System Settings \> Internet Accounts, turn off an account's features one at a time to find the one causing the load. **Risk:** Can remove the feature's data from your apps. Apple says turning it on again may restore the data. ([support.apple.com](https://support.apple.com/guide/mac-help/change-internet-accounts-settings-on-mac-mh35705/mac), reported)
- Sign out of your Apple Account, restart, then sign in again. This helped some Catalina users, but not everyone. **Risk:** The guide names none. iCloud syncing will probably pause while signed out. ([macrumors.com](https://www.macrumors.com/guide/accountsd), reported)
- Rename Accounts4.sqlite in ~/Library/Accounts, restart, then restore its original name. This 2020 workaround helped some users. **Risk:** Not an Apple procedure. The article urges caution because it affects your ability to log in to iCloud. ([macreports.com](https://macreports.com/mac-running-slow-noisy-fan-accountsd-high-cpu-usage/), reported)

## Is accountsd a virus?

The genuine accountsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accountsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Accounts.framework/Versions/A/Support/accountsd`.

## Can I disable accountsd?

- Probably apps and services such as Mail, Calendar, Contacts and iCloud could not read or update accounts. (inferred)

## What does accountsd do?

It is a per-user agent inside Apple's Accounts framework. Apple says that framework gives apps access to accounts in a system-managed Accounts database, so that apps do not need to store logins themselves. Its launchd job offers two Mach services, one named for account management and one for OAuth signing. Its entitlements also reach into iCloud, keychain, Find My, Family, payment and mail services.

**Starts.** On demand.

**Connected with.** Internet Accounts in System Settings, Apple Account and iCloud, Mail, Contacts, Calendar.

**History.** Apple lists the Accounts framework as available since macOS 10.8 and now deprecated for new apps. The sources do not say when accountsd first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.77 s in the first hour after startup |
| Wakeups, idle desktop | 5 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, photos, `kTCCServiceWillow`.
- **Entitlements:** 88, among them private user data (5), protected system storage (3), credentials and keys (3), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.accountsd.accountmanager`, `com.apple.accountsd.oauthsigner`.

<details><summary>All 88 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.photos.service.internal.cloud`
- `com.apple.private.photos.service.librarymanagement`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager`

**Protected system storage**

- `com.apple.private.security.storage.Accounts`
- `com.apple.private.security.storage.Mail`
- `com.apple.private.security.storage.Notes`

**Credentials and keys**

- `com.apple.private.keychain.allow-delete-internal-on-sign-out`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.findmydeviced.findmydevice-user-agent.access`
- `com.apple.icloud.searchpartyd.beaconmanager`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.device-configuration.effective-configuration-ids.read`
- `com.apple.private.ids.registration`
- `com.apple.private.network.socket-delegate`

**Other**

- `adi-client`
- `com.apple.CoreRoutine.CloudSync`
- `com.apple.Safari.PasswordBreachHelper`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.account.dca.fullaccess`
- `com.apple.accounts.inactive.fullaccess`
- `com.apple.appleaccount.appleaccount-delete`
- `com.apple.appleidsetup.signout`
- `com.apple.application-identifier`
- `com.apple.authkit.client.internal`
- `com.apple.cards.all-access`
- `com.apple.cdp.followup`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.chronoservices`
- `com.apple.developer.homekit`
- `com.apple.imagent`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.payment.all-access`
- `com.apple.pds.clientid`
- `com.apple.peerpayment.all-access`
- `com.apple.private.ClassKit.internal`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.accounts.bundleidspoofing`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstored`
- `com.apple.private.ckks.currentitempointers_read`
- `com.apple.private.ckks.currentitempointers_write`
- `com.apple.private.ckks.plaintextfields`
- `com.apple.private.clouddocs.account-access`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.dmd.policy`
- `com.apple.private.email`
- `com.apple.private.familycircle`
- `com.apple.private.followup`
- `com.apple.private.game-center`
- `com.apple.private.groupkit.allgroups`
- `com.apple.private.homekit`
- `com.apple.private.iaaccounts`
- `com.apple.private.ind.client`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.ndoagent`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.octagon`
- `com.apple.private.personas.propagate`
- `com.apple.private.protectedcloudstorage.keysyncing`
- `com.apple.private.rsr-cryptex-access`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.social.facebook.token`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.vfs.allow-low-space-writes`
- `com.apple.rapport.Client`
- `com.apple.securebackupd.access`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.transparencyd.accounts-support`
- `com.apple.usermanagerd.persona.background`
- `com.apple.usermanagerd.persona.fetch`
- `com.apple.usermanagerd.persona.observer`

</details>

## Files

- `~/Library/Accounts/Accounts4.sqlite`: The user's accounts database. Fleet notes that it is not a documented Apple interface, and that its agent needs Full Disk Access to read it. ([source](https://fleetdm.com/tables/apple_accounts))

## Management profile keys

- `allowAccountModification`: On macOS 14 or later, false prevents users from modifying accounts such as Apple Accounts and internet accounts for Mail, Contacts and Calendar. It does not stop the process. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/restrictions.json))

## launchd jobs

- `com.apple.accountsd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accountsd.plist`

## Security history

- [CVE-2026-64733](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An app may be able to fingerprint the user. Apple names the component Accounts Framework, not this process.

## Discussion elsewhere

1. [NOT Fixed: accountsd using 400% CPU on MacOS Catalina 10.15.7 (19H2)](https://gist.github.com/l3nz/9fe151c0d398055b000d59b644f13c65) (GitHub Gist, 2020): Log lines and weeks of user follow-ups on which workarounds lasted. Some replace system databases.
2. [apple\_accounts table](https://fleetdm.com/tables/apple_accounts) (Fleet): How admins can query the accounts database, plus a related change in macOS 27.
3. [accountsd high CPU usage guide](https://www.macrumors.com/guide/accountsd) (MacRumors, 2020-10-01): Overview of the 2020 issue and attempted workarounds, with cautions.
4. [Catalina 10.15.7 Update: accountsd using 400% CPU if using iCloud or Mail](https://mrmacintosh.com/catalina-10-15-7-update-accountsd-using-400-if-using-icloud-mail/) (Mr. Macintosh, 2020-09-28): An admin's running record of the Catalina 10.15.7 problem, with affected versions and attempted workarounds.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about accountsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accountsd%3A%20&process=accountsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accountsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
