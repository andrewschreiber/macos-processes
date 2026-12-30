---
name: "sharingd"
summary: "Runs AirDrop, Handoff and Instant Hotspot discovery, and lets the Finder connect to shared computers and Remote Discs."
summary_basis: documented
path: "/usr/libexec/sharingd"
kind: agent
launchd_labels: ["com.apple.sharingd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sharingd

Runs AirDrop, Handoff and Instant Hotspot discovery, and lets the Finder connect to shared computers and Remote Discs.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/sharingd)

## Why is sharingd using so much CPU?

- Some users report long periods of high CPU use, even with sharing options off; no confirmed cause was found. ([discussions.apple.com](https://web.archive.org/web/20261119161242/https://discussions.apple.com/thread/251263573), reported, not rechecked)
- On macOS Ventura, sharingd and CMFSyncAgent were seen busy together; one user linked it to blank or very large iCloud contacts entries. ([forums.macrumors.com](https://forums.macrumors.com/threads/m1-macbook-pro-ventura-process-cpu-usage.2367409/), reported, not rechecked)

## What you can do

- If CPU use stays high, turn off Handoff in System Settings \> General \> AirDrop & Continuity; users report mixed results. **Risk:** No Handoff or copy and paste between your Apple devices until you turn it on again. ([discussions.apple.com](https://web.archive.org/web/20261119161242/https://discussions.apple.com/thread/251263573), reported, not rechecked)
- If CMFSyncAgent is also busy, correct iCloud contacts that are blank or have very many phone numbers. **Risk:** Deleted contacts disappear from all devices on the same iCloud account, so export a copy first. Only one user reported this fix. ([forums.macrumors.com](https://forums.macrumors.com/threads/m1-macbook-pro-ventura-process-cpu-usage.2367409/), reported, not rechecked)
- On macOS Tahoe, install 26.5 or later. It fixes an AirDrop flaw that may let an attacker in a privileged network position cause a denial of service. **Risk:** System update, so back up first. A June 2026 news report said two related crash bugs were not yet publicly resolved. ([support.apple.com](https://support.apple.com/127115), documented)

## Is sharingd a virus?

The genuine sharingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sharingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sharingd`.

## Can I disable sharingd?

- AirDrop, Handoff, Instant Hotspot discovery, and Finder access to shared computers and Remote Discs, per the man page. ([unix.com](https://www.unix.com/man-page/mojave/8/sharingd/), documented)
- AirPlay, Universal Clipboard, Continuity Camera and NameDrop. A security report says one crash of sharingd disables all of them. ([thehackernews.com](https://thehackernews.com/2026/06/airdrop-and-quick-share-flaws-let.html), reported)

**Supported way to turn it off.** No single switch turns off everything. Handoff and AirDrop receiving are in System Settings \> General \> AirDrop & Continuity (AirDrop & Handoff in some earlier versions).

## What does sharingd do?

launchd runs it as an agent for the logged-in user and restarts it after it quits. Its Mach services also cover the share sheet, Classroom transfers and Auto Unlock hints.

**Starts.** Kept running by launchd.

**Connected with.** AirDrop, Handoff and Universal Clipboard, Instant Hotspot, Shared computers and Remote Disc in the Finder, Share sheet.

**History.** First appeared in Mac OS X 10.9 and iOS 7, per the man page.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0.1 s in 30 minutes, 0.83 s in the first hour after startup |
| Wakeups, idle desktop | 307 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`, photos.
- **Entitlements:** 135, among them private user data (2), protected system storage (3), security controls (2), credentials and keys (7), kernel and hardware (4), Network and iCloud (20). They show what it may do, not what it does.
- **Mach services:** 15, for example `com.apple.AutoUnlock.AuthenticationHintsProvider`, `com.apple.SharingServices`, `com.apple.StatusKit.local.client-com.apple.sharingd`.
- **Network:** It talks to nearby Apple devices, and its entitlements also cover Bluetooth, Apple push notifications and iCloud (CloudKit).

<details><summary>All 135 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.AirDrop`
- `com.apple.private.security.storage.HomeKit`
- `com.apple.private.security.storage.Photos`

**Security controls**

- `com.apple.private.endpoint-security.submit.authentication.auto-unlock`
- `com.apple.private.netauth.quarantine.opt-out`

**Credentials and keys**

- `com.apple.keystore.device`
- `com.apple.keystore.device.remote-session`
- `com.apple.keystore.device.uuid`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.system-keychain`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Kernel and hardware**

- `com.apple.private.driverkit.driver-access`
- `com.apple.private.skywalk.register-kernel-pipe`
- `com.apple.security.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.fmfd.access`
- `com.apple.networkd_privileged`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.agent.GroupRestricted`
- `com.apple.private.ids.continuity`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.session`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.networkextension.configuration`
- `com.apple.samples.cloudkit.sharing`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `abs-client`
- `com.apple.CompanionLink`
- `com.apple.PairingManager.HomeKit`
- `com.apple.PairingManager.Read`
- `com.apple.PairingManager.Write`
- `com.apple.StatusKit.client`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.corecapture.manager-access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.hardened-process`
- `com.apple.developer.homekit`
- `com.apple.developer.homekit.background-mode`
- `com.apple.developer.sensitivecontentanalysis.client`
- `com.apple.dmd-access`
- `com.apple.dmd.operation.fetch-classroom-instructor-endpoint`
- `com.apple.extensionkit.host.extension-point-identifiers`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.homekit.private-spi-access`
- `com.apple.locationd.peer_ranging`
- `com.apple.mediaanalysisd.client`
- `com.apple.mobileactivationd.spi`
- `com.apple.nearbyinteraction.background`
- `com.apple.netauth.user.auth`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CacheDelete`
- `com.apple.private.CloudSharing.SPI`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.airdrop.client`
- `com.apple.private.application-service-browse`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.biome.writer`
- `com.apple.private.communicationsfilter`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corewifi`
- `com.apple.private.dmd.policy`
- `com.apple.private.familycircle`
- `com.apple.private.homekit`
- `com.apple.private.homekit.pairing-identity`
- `com.apple.private.homekit.pairing-identity.private`
- `com.apple.private.neagent`
- `com.apple.private.nearbyinteraction.auth-ranging`
- `com.apple.private.nearbyinteraction.auto-tech-selection`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.necp.match`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.octagon`
- `com.apple.private.opendirectoryd.identity`
- `com.apple.private.opendirectoryd.identity-write`
- `com.apple.private.runningboard.roles`
- `com.apple.private.screentime-communication`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.storage-exempt`
- `com.apple.private.sharing.XPCHelperAccess`
- `com.apple.private.skywalk.register-user-pipe`
- `com.apple.private.sysdiagnose`
- `com.apple.private.voicememod.client`
- `com.apple.rapport.Client`
- `com.apple.rapport.RegenerateIdentity`
- `com.apple.rapport.people`
- `com.apple.runningboard.sharing.airdrop`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.managed-preference.read-only`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.sharing.Client`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Services`
- `com.apple.sharing.Session`
- `com.apple.studentd-access`
- `com.apple.symptom_diagnostics.report`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.wifi.awdl`
- `com.apple.wifi.eap-nearby-device-setup-config-copy`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wifi.set_power`
- `com.apple.wifip2pd`
- `com.apple.wlan.authentication`

</details>

## Files

- `com.apple.sharingd.plist`: Preferences file that holds the AirDrop ID and discoverability mode, according to an iOS-focused forensic article. The full macOS path was not confirmed. ([source](https://mac4n6.com/blog/2020/6/5/analysis-of-apple-unified-logs-quarantine-edition-entry-11-airdropping-some-knowledge))

## Management profile keys

- `allowAirDrop`: If false, disables AirDrop. Available from macOS 10.13. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowActivityContinuation`: If false, disables activity continuation (Handoff). Available from macOS 10.15; use on unsupervised devices is deprecated. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowAutoUnlock`: If false, disallows auto unlock. Available from macOS 10.12; use on unsupervised devices is deprecated. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.sharingd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.sharingd.plist`

## Security history

- [CVE-2026-43667](https://support.apple.com/127115), fixed in macOS Tahoe 26.5: An attacker in a privileged network position may be able to cause a denial-of-service. Apple names the component AirDrop, not this process.
- [CVE-2025-24097](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to read arbitrary file metadata. Apple names the component AirDrop, not this process.
- [CVE-2025-30463](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to access sensitive user data. Apple names the component Handoff, not this process.

## Discussion elsewhere

1. [AirDrop and Quick Share Flaws Let Nearby Attackers Trigger Crashes and Bypass Checks](https://thehackernews.com/2026/06/airdrop-and-quick-share-flaws-let.html) (The Hacker News, 2026-06): Three AirDrop bugs that crash sharingd, versions tested, and fix status in June 2026.
2. [\[macOS 26.4.x, iOS 26.4.x\] Handoff broken?](https://developer.apple.com/forums/thread/824472) (Apple Developer Forums, 2026): sharingd log errors when Handoff fails; replies disagree on whether 26.5 fixed it.
3. [Analysis of Apple Unified Logs: Quarantine Edition \[Entry 11\] – AirDropping Some Knowledge](https://mac4n6.com/blog/2020/6/5/analysis-of-apple-unified-logs-quarantine-edition-entry-11-airdropping-some-knowledge) (mac4n6, 2020-06-05): Log queries for AirDrop activity, useful to defenders; focuses on iOS.
4. [m1 macbook pro ventura process cpu usage](https://forums.macrumors.com/threads/m1-macbook-pro-ventura-process-cpu-usage.2367409/) (MacRumors Forums): A Ventura user ties high CPU in sharingd and CMFSyncAgent to bad iCloud contacts.
5. [stopping sharingd from loading / consuming 100% of CPU](https://web.archive.org/web/20261119161242/https://discussions.apple.com/thread/251263573) (Apple Community, archived copy): Older user reports of high CPU use with sharing off.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about sharingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharingd%3A%20&process=sharingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
