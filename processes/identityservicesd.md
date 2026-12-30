---
name: "identityservicesd"
summary: "Runs Apple Identity Services (IDS), linking apps such as Messages to Apple's push service for iMessage, FaceTime and Continuity."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/IDS.framework/identityservicesd.app/Contents/MacOS/identityservicesd"
kind: agent
launchd_labels: ["com.apple.identityservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# identityservicesd

Runs Apple Identity Services (IDS), linking apps such as Messages to Apple's push service for iMessage, FaceTime and Continuity.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/identityservicesd)

## Why is identityservicesd using so much CPU?

- A very large ids.db file. One user saw high CPU and stalled Messages sync start at about 1 GB. ([discussions.apple.com](https://web.archive.org/web/20261116212406/https://discussions.apple.com/thread/255880975), reported, not rechecked)
- A macOS update. One user reported about 100% CPU after updating to Sequoia 15.4. No cause was confirmed. (reported)

## What you can do

- If Messages stops syncing during high CPU use, force quit identityservicesd in Activity Monitor; launchd restarts it. **Risk:** Briefly interrupts Messages and other features that use it. The user who reported this saw the problem return, often within 15 minutes. ([discussions.apple.com](https://web.archive.org/web/20261116212406/https://discussions.apple.com/thread/255880975), reported, not rechecked)
- If ids.db in ~/Library/IdentityServices is near 1 GB, one user quits Messages, deletes that folder and reopens Messages. **Risk:** Deletes local identity data and is not documented by Apple. Back up the folder first. You may have to sign in again. The user got only a few days of relief. ([discussions.apple.com](https://web.archive.org/web/20261116212406/https://discussions.apple.com/thread/255880975), reported, not rechecked)

## Is identityservicesd a virus?

The genuine identityservicesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.identityservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IDS.framework/identityservicesd.app/Contents/MacOS/identityservicesd`.

## Can I disable identityservicesd?

- iMessage sending is likely to fail, because messages pass through this process. ([nowsecure.com](https://www.nowsecure.com/blog/2021/01/27/reverse-engineering-imessage-leveraging-the-hardware-to-protect-the-software/), inferred)
- Handoff is probably affected: a 2018 system log shows this process starting Bluetooth advertising of type Activity. ([gist.github.com](https://gist.github.com/6f841e2ea881c7ef2d57e9134109a2f9), inferred)

**Supported way to turn it off.** No single switch is known. For iMessage only, choose Messages \> Settings, click iMessage, then sign out. FaceTime and Handoff have their own settings.

## What does identityservicesd do?

A 2021 NowSecure analysis gives the iMessage send path as Messages.app, imagent, identityservicesd, then apsd, which handles the network. On macOS 27.3 it is a launchd agent that runs as the logged-in user and is kept alive.

**Starts.** Restarted under conditions.

**Connected with.** iMessage and the Messages app, FaceTime, Handoff and Continuity.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0.06 s in 30 minutes, 1.41 s in the first hour after startup |
| Wakeups, idle desktop | 24 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 75, among them private user data (2), protected system storage (1), credentials and keys (4), kernel and hardware (6), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.identityservicesd.aps`, `com.apple.identityservicesd.desktop.auth`, `com.apple.identityservicesd.desktop.sim2host`.
- **Network:** Users of network monitors report connections to Apple addresses, including the host init.ess.apple.com. Apple says devices query its Identity Service for public keys and push addresses. The full list of hosts is not known yet.

<details><summary>All 75 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.IdentityServices`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.keychain.sysbound`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Kernel and hardware**

- `com.apple.private.FairPlayIOKitUserClient.access`
- `com.apple.private.ProvInfoIOKitUserClient.access`
- `com.apple.private.iokit.interactive-push`
- `com.apple.private.kernel.global-proc-info`
- `com.apple.private.skywalk.register-kernel-pipe`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.networkd_privileged`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-client-cert-access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.network.interface-control`
- `com.apple.private.network.socket-delegate`

**Other**

- `AvpFairPlayUserClient.access`
- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.CoreRoutine.SafetyMonitor`
- `com.apple.StatusKit.presence.clientID`
- `com.apple.StatusKit.publish.allTypes`
- `com.apple.StatusKit.subscribe.allTypes`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.appleaccount.usernotifications`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.internal`
- `com.apple.coreduetd.allow`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.odi.internal`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.cloudtelemetry`
- `com.apple.private.communicationsfilter`
- `com.apple.private.dark-wake-push`
- `com.apple.private.familycircle`
- `com.apple.private.followup`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.imcore.imtransferservice`
- `com.apple.private.kvs.ignore-quota`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.notificationcenter.internalpushclient`
- `com.apple.private.push-to-wake`
- `com.apple.private.rtcreportingd`
- `com.apple.private.skywalk.observe-stats`
- `com.apple.private.skywalk.register-user-pipe`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.vfs.allow-low-space-writes`
- `com.apple.security.attestation.access`
- `com.apple.security.lockdownmode.read`
- `com.apple.symptom_diagnostics.report`
- `com.apple.tailspin.dump-output`
- `com.apple.transparency.kt`
- `com.apple.videoconference.allow-conferencing`
- `com.apple.videoconference.camera`

</details>

## Files

- `~/Library/IdentityServices/ids.db`: The local IDS database. One user reported daily growth to about 1 GB. ([source](https://web.archive.org/web/20261116212406/https://discussions.apple.com/thread/255880975))

## Management profile keys

- `allowActivityContinuation (com.apple.applicationaccess)`: If false, disables activity continuation (Handoff). Available from macOS 10.15. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.identityservicesd` (agent): `/System/Library/LaunchAgents/com.apple.identityservicesd.plist`

## Security history

- [CVE-2023-27928](https://support.apple.com/en-us/HT213670), fixed in macOS Ventura 13.3: An app may be able to access information about a user's contacts. Apple names the component Identity Services, not this process.

## Discussion elsewhere

1. [identityservicesd high cpu + Messages stops syncing until I kill identityservicesd](https://web.archive.org/web/20261116212406/https://discussions.apple.com/thread/255880975) (Apple Community, archived copy): A year of the problem on several Macs, the growing ids.db file and a scripted workaround.
2. [Identity Services](https://theapplewiki.com/wiki/Identity_Services) (The Apple Wiki): Technical notes on the IDS protocol, including registration request fields.
3. [identityservicesd connecting to chinese servers](https://forums.macrumors.com/threads/identityservicesd-connecting-to-chinese-servers.2409199) (MacRumors Forums): Asks why a network monitor places init.ess.apple.com in China.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about identityservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=identityservicesd%3A%20&process=identityservicesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22identityservicesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
