---
name: "syncdefaultsd"
summary: "Runs Apple's iCloud key-value store, which syncs small app settings and state between devices on the same Apple Account."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SyncedDefaults.framework/Support/syncdefaultsd"
kind: agent
launchd_labels: ["com.apple.syncdefaultsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# syncdefaultsd

Runs Apple's iCloud key-value store, which syncs small app settings and state between devices on the same Apple Account.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/syncdefaultsd)

## Why is syncdefaultsd using so much CPU?

- An app changes a synced value, or iCloud reports a change from another device. ([developer.apple.com](https://developer.apple.com/documentation/foundation/nsubiquitouskeyvaluestore/synchronize%28%29.md), documented)
- Signing in to an Apple Account, when local changes are sent to iCloud and reconciled. ([developer.apple.com](https://developer.apple.com/documentation/foundation/nsubiquitouskeyvaluestore.md), documented)
- Turning off iCloud Drive sync, when one Ventura user reported 100% CPU use. ([discussions.apple.com](https://web.archive.org/web/20261116101128/https://discussions.apple.com/thread/254439611), reported, not rechecked)
- Repeated large uploads after a Big Sur update: a user reported gigabytes, with no confirmed cause. ([discussions.apple.com](https://web.archive.org/web/20261118101047/https://discussions.apple.com/thread/252753566), reported, not rechecked)

**Normal or not?** Apple limits each app to 1 MB of values and describes updates as limited to several times per minute. Uploads of hundreds of megabytes, as some users reported, do not fit that design.

## What you can do

- For constant uploads, sign out of iCloud and back in. A Big Sur user said this stopped them for some days, until a reboot. **Risk:** Stops all iCloud syncing while signed out and may remove local copies of iCloud data; first make sure important data is synced or backed up. ([discussions.apple.com](https://web.archive.org/web/20261118101047/https://discussions.apple.com/thread/252753566), reported, not rechecked)
- If you develop an app that syncs poorly, keep its data far below the limits; Apple's support engineer suggests CloudKit for tens of KiB or more. **Risk:** CloudKit needs code changes and migration of user data. ([developer.apple.com](https://developer.apple.com/forums/thread/785350), documented, not rechecked)

## Is syncdefaultsd a virus?

The genuine syncdefaultsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.syncdefaultsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SyncedDefaults.framework/Support/syncdefaultsd`.

## Can I disable syncdefaultsd?

- Apps that use the store would probably stop syncing settings, and changes would stay on this Mac. (inferred)

## What does syncdefaultsd do?

Apple's man page calls it the system daemon behind NSUbiquitousKeyValueStore, with no configuration options, and says users should not run it manually. launchd runs it as an agent for the logged-in user, and each app can store up to 1024 keys.

**Starts.** On demand.

**Connected with.** iCloud, App settings that sync between devices, iCloud Keychain (reported in 2017).

**History.** Apple lists the interface as available since macOS 10.7, and a 2011 user thread about Lion already names syncdefaultsd.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.4 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, `kTCCServiceSystemPolicyAppData`, iCloud files.
- **Entitlements:** 36, among them private user data (4), protected system storage (2), credentials and keys (1), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.kvsd`, `com.apple.kvsd`.
- **Network:** It exchanges key-value data with Apple's iCloud servers, and its entitlements also cover CloudKit and Apple push notifications. Apple lists \*.icloud.com, \*.apple-cloudkit.com and \*.push.apple.com for these services, but not which hosts this process uses.

<details><summary>All 36 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.containers`

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.allowUnverifiedAccount`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.supportservice`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.network.socket-delegate`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.dark-wake-push`
- `com.apple.private.iaaccounts`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.storage-exempt.heritable`
- `com.apple.private.ubiquity-kvstore-manage`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.enterprise-volume-access`
- `com.apple.usermanagerd.persona.background`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/SyncedPreferences/com.apple.kvs/com.apple.KeyValueService.EndToEndEncrypted-Production.sqlite`: Database a user saw held open, with its -wal and -shm files, on Big Sur; not confirmed for macOS 27. ([source](https://web.archive.org/web/20261118101047/https://discussions.apple.com/thread/252753566))

## Management profile keys

- `allowCloudDocumentSync`: In the com.apple.applicationaccess payload, false disables document and key-value syncing to iCloud. Available since macOS 10.11, but not with user enrollment. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.syncdefaultsd` (agent): `/System/Library/LaunchAgents/com.apple.syncdefaultsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Key-value storage will not sync data past a certain size](https://developer.apple.com/forums/thread/785350) (Apple Developer Forums, 2025): Apple's support engineer explains how much data belongs in the store.
2. [syncdefaultsd constantly uploading -an iCloud problem in Big Sur](https://web.archive.org/web/20261118101047/https://discussions.apple.com/thread/252753566) (Apple Community, archived copy): User reports of repeated large uploads, and what signing out of iCloud did.
3. [syncdefaultsd running at 100% CPU on MacOS Ventura](https://web.archive.org/web/20261116233456/https://discussions.apple.com/thread/254898707) (Apple Community, archived copy): Long-running high CPU use on an Intel iMac with Ventura 13.3.1.
4. [syncdefaults eating 100% of system processor in Ventura](https://web.archive.org/web/20261116101128/https://discussions.apple.com/thread/254439611) (Apple Community, archived copy): Links high CPU use to turning off iCloud Drive sync.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about syncdefaultsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=syncdefaultsd%3A%20&process=syncdefaultsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22syncdefaultsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
