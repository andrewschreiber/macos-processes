---
name: "cloudd"
summary: "Moves CloudKit data between the Mac and iCloud for Apple apps, iCloud Drive and third-party apps that sync through CloudKit."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CloudKitDaemon.framework/Support/cloudd"
kind: daemon
launchd_labels: ["com.apple.cloudd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cloudd

Moves CloudKit data between the Mac and iCloud for Apple apps, iCloud Drive and third-party apps that sync through CloudKit.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/cloudd)

## Why it gets busy

- An app sends local changes to CloudKit or fetches remote changes. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md), documented)
- A newly installed app that syncs with CloudKit through Core Data first launches, which schedules an initial import. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md), documented)
- Files upload to iCloud Drive, as a log study of macOS Sonoma shows. ([eclecticlight.co](https://eclecticlight.co/2024/02/29/icloud-drive-in-sonoma-copying-a-file/), reported)
- An iCloud Drive upload stalls over HTTP/3 and retries repeatedly, as users reported on macOS 26.4.1 and 27.2. ([developer.apple.com](https://developer.apple.com/forums/thread/822534), reported)

**Normal or not?** A delay alone does not prove a fault. Apple says the system often defers sync on purpose, and some throttles last for hours. Uploads that never finish, with repeated failed putContainer entries from cloudd in the log, match a reported upload bug.

## What you can do

- If you suspect one app's sync, turn off iCloud for it: System Settings \> your name \> iCloud, then select the app or click See All. **Risk:** The app's data then exists only on this Mac, and changes no longer reach your other devices. ([support.apple.com](https://support.apple.com/118225), documented)
- To find the cause, install Apple's CloudKit logging profile, reproduce the problem, note the times, capture a sysdiagnose, and look for CloudKit errors and throttles. **Risk:** Diagnoses only. Apple says the logs are typically overwhelming, so narrow them down by the noted times. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md), documented)
- For iCloud Drive uploads stuck on HTTP/3, one user ended both the user-level cloudd and nsurlsessiond, which restart within seconds. Ending cloudd alone did not help. **Risk:** It may not work: a macOS 27.2 user ended both, and new connections stalled again. Do not use killall nsurlsessiond, which also ends the privileged system copy. Apple has not confirmed a fix. ([developer.apple.com](https://developer.apple.com/forums/thread/822534), reported)
- Developers: if a sandboxed app is denied access to com.apple.cloudd, import CloudKit and use a CloudKit type in the code to link the framework. **Risk:** Needs a new build. An Apple engineer suggested this workaround, and the poster did not report the result. ([developer.apple.com](https://developer.apple.com/forums/thread/857789), documented)

## Is cloudd a virus?

The genuine cloudd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudKitDaemon.framework/Support/cloudd`.

## Can I disable cloudd?

- Apps that sync through CloudKit cannot exchange data with iCloud. One app blocked from reaching cloudd logged "Error connecting to CloudKit daemon" and synced no records. ([developer.apple.com](https://developer.apple.com/forums/thread/857789), reported)
- Core Data apps that use NSPersistentCloudKitContainer would probably stop importing and exporting changes. ([developer.apple.com](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md), inferred)
- iCloud Drive downloads would probably stall, because bird and cloudd do most of that work. ([eclecticlight.co](https://eclecticlight.co/2018/04/04/inside-icloud-drive-downloading/), inferred)

**Supported way to turn it off.** No switch turns off cloudd itself. To stop sync for an app, turn it off in System Settings \> your name \> iCloud \> See All.

**`launchctl disable`** (`com.apple.cloudd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does cloudd do?

One copy runs as an agent for the logged-in user, and another can run as root for system use. dasd decides when an app's sync may run, apsd delivers the push messages that announce remote changes, and bird has been seen working alongside cloudd in iCloud Drive transfers.

**Starts.** On demand.

**Connected with.** iCloud Drive, Third-party apps that sync through iCloud, Photos, Notes, Safari.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 18 MB in 2 copies |
| CPU time, idle desktop | 0.01 s in 30 minutes, 3.09 s in the first hour after startup |
| Wakeups, idle desktop | 121 in 30 minutes |
| Started by launchd | 2 times in the first hour |
| Memory, login screen | 3 to 3.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 56, among them private user data (6), protected system storage (6), credentials and keys (3), kernel and hardware (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.cloudd.system`, `com.apple.cloudd.system.cache-delete`.
- **Network:** Apple's host list for iCloud includes \*.icloud.com, \*.apple-cloudkit.com and \*.icloud-content.com on port 443, and gateway.icloud.com for CloudKit content, but does not name cloudd. Users have also seen iCloud Drive uploads go to Google and Amazon storage hosts, and cloudd use a local Content Caching server.

<details><summary>All 56 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.events.subscriber`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.CloudKit`
- `com.apple.private.security.storage.Notes`
- `com.apple.private.security.storage.Photos`
- `com.apple.private.security.storage.Safari`
- `com.apple.private.security.storage.containers`
- `com.apple.private.security.storage.iCloudDrive`

**Credentials and keys**

- `com.apple.private.keychain.sysbound`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.networkd.configure_connection_pool`
- `com.apple.networkd.set_account_identifier`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `abs-client`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.cdp.walrus`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.pds.clientid`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.accounts.bundleidspoofing`
- `com.apple.private.associated-domains`
- `com.apple.private.ckks.currentitempointers_read`
- `com.apple.private.ckks.plaintextfields`
- `com.apple.private.cloudtelemetry`
- `com.apple.private.dark-wake-push`
- `com.apple.private.iaaccounts`
- `com.apple.private.nsurlsession-allow-override-connection-pool`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.octagon`
- `com.apple.private.octagon.walrus`
- `com.apple.private.protectedcloudstorage.keysyncing`
- `com.apple.private.rtcreportingd`
- `com.apple.private.security.daemon-container`
- `com.apple.private.swc.additional-service-details-provider`
- `com.apple.private.vfs.open-by-id`
- `com.apple.securebackupd.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.usermanagerd.persona.background`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Management profile keys

- `allowCloudDocumentSync`: In com.apple.applicationaccess. False disables document and key-value syncing to iCloud. macOS 10.11 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowCloudPhotoLibrary`: In com.apple.applicationaccess. False disables iCloud Photo Library. macOS 10.12 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowCloudKeychainSync`: In com.apple.applicationaccess. False disables iCloud Keychain synchronization. macOS 10.12 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.cloudd` (daemon): `/System/Library/LaunchDaemons/com.apple.cloudd.plist`

## Security history

- [CVE-2025-24215](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: A malicious app may be able to access private information. Apple names the component CloudKit, not this process.

## Discussion elsewhere

1. [iCloud Drive silent upload deadlock caused by stale HTTP/3 session in nsurlsessiond (FB22476701)](https://developer.apple.com/forums/thread/822534) (Apple Developer Forums, 2026-04-11): Logs, repeated tests and a log check for stuck uploads, with a later macOS 27.2 report.
2. [CloudKit sync fails in macOS TestFlight build – sandbox denies com.apple.cloudd](https://developer.apple.com/forums/thread/857789) (Apple Developer Forums, 2026-11): Exact errors when a sandboxed app cannot reach cloudd, with an Apple engineer's workaround.
3. [TN3163: Understanding the synchronization of NSPersistentCloudKitContainer](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md) (Apple Developer, 2024-02-20): Apple on how cloudd, dasd and apsd work together and how to read the sync logs.
4. [iCloud Drive in Sonoma: Copying a file](https://eclecticlight.co/2024/02/29/icloud-drive-in-sonoma-copying-a-file/) (The Eclectic Light Company, 2024-02-29): Follows one file upload through the log, including use of a local Content Caching server.
5. [Inside iCloud Drive: Downloading](https://eclecticlight.co/2018/04/04/inside-icloud-drive-downloading/) (The Eclectic Light Company, 2018-04-04): cloudd log messages at each stage of an iCloud Drive download, on older macOS.

## What is missing

Its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about cloudd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cloudd%3A%20&process=cloudd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cloudd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
