---
name: "appleaccountd"
summary: "Probably handles Apple Account features, including account recovery contacts, Legacy Contacts and account notifications. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/appleaccountd"
kind: agent
launchd_labels: ["com.apple.appleaccountd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# appleaccountd

Probably handles Apple Account features, including account recovery contacts, Legacy Contacts and account notifications. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Account in System Settings, Account recovery contacts, Legacy Contact, Family Sharing, iCloud |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about appleaccountd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleaccountd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleaccountd%3A%20&process=appleaccountd) |

## What it does

It is a launchd agent that runs as the logged-in user. Its registered services cover account, identity, custodian, inheritance and user notification requests. The custodian and inheritance services probably match the features Apple calls recovery contacts and Legacy Contacts. It is a different process from accountsd, which has a similar name and many more reports online.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appleaccountd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/appleaccountd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Setting up or using recovery contacts and Legacy Contacts on this Mac would probably fail, as they probably match its custodian and inheritance services. (inferred)
- Some Apple Account notifications would probably not appear, because it registers a service for them. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothAlways`, `kTCCServiceBluetoothPeripheral`, `kTCCServiceLiverpool`.
- **Entitlements:** 80, among them private user data (3), protected system storage (1), credentials and keys (3), kernel and hardware (3), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** 11, for example `com.apple.aa.accountService.xpc`, `com.apple.aa.custodian.xpc`, `com.apple.aa.daemon.xpc`.
- **Network:** Probably Apple servers only: its entitlements and frameworks cover Apple push notifications, CloudKit (iCloud) and IDS, Apple's identity and messaging service. No published host list was found.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.appleaccountd`

**Credentials and keys:** `com.apple.keystore.lockassertion`, `com.apple.private.keychain.sysbound`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.security.network.client`, `com.apple.security.ts.cloudkit-client`

**Other:** `AvpFairPlayUserClient.access`, `application-identifier`, `com.apple.AuthKit.AgeRangeSettingsCache`, `com.apple.TapToRadarKit.service-access`, `com.apple.account.dca.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.birthday`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.cdp.followup`, `com.apple.cdp.recovery`, `com.apple.cdp.recoverykey`, `com.apple.cdp.statemachine`, `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.cdp.walrus.pcskeys`, `com.apple.developer.hardened-process`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.debugapplications`, `com.apple.frontboard.launchapplications`, `com.apple.imagent`, `com.apple.imagent.chat`, `com.apple.intelligenceplatform.View`, `com.apple.mkb.usersession.info`, `com.apple.mkb.usersession.keybagopaquedata`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.familycircle`, `com.apple.private.followup`, `com.apple.private.imcore.imagent`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.notificationcenter-system`, `com.apple.private.octagon`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.script-restrictions`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.daemon-container`, `com.apple.security.ts.tmpdir`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.usermanagerd.persona.fetch`, `platform-application`

</details>

## launchd jobs

- `com.apple.appleaccountd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.appleaccountd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss appleaccountd

Seen it use too much CPU, or know what is missing here? [Open an issue about appleaccountd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=appleaccountd%3A%20&process=appleaccountd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22appleaccountd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleaccountd.md)
