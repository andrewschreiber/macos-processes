---
name: "akd"
summary: "The AuthKit daemon handles Apple Account (Apple ID) authentication for iCloud, Sign in with Apple and other Apple services."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AuthKit.framework/Versions/A/Support/akd"
kind: daemon
launchd_labels: ["com.apple.akd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# akd

The AuthKit daemon handles Apple Account (Apple ID) authentication for iCloud, Sign in with Apple and other Apple services.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/akd)

## Why it gets busy

- Apple Account or iCloud activity that needs authentication, such as iCloud Photos downloads or iCloud backups. ([osxdaily.com](https://osxdaily.com/2023/10/14/what-is-akauthorizationremoteview-and-akd-process-on-mac/), reported)
- A temporary login or authentication problem with an Apple service. ([osxdaily.com](https://osxdaily.com/2023/10/14/what-is-akauthorizationremoteview-and-akd-process-on-mac/), reported)
- An Apple Account password change. ([osxdaily.com](https://osxdaily.com/2023/10/14/what-is-akauthorizationremoteview-and-akd-process-on-mac/), reported)

**Normal or not?** Failed authentication events from akd are not proof of an attack: Rapid7 InsightIDR admins reported them on a brand-new Mac and linked them to macOS updates, account changes and failed app updates.

## What you can do

- If Apple Account sign-in fails on a filtered network, allow gsa.apple.com and idmsa.apple.com, which Apple lists for authentication, on TCP port 443. **Risk:** May conflict with a policy that blocks Apple Accounts. ([support.apple.com](https://support.apple.com/en-am/101555), documented)

## Is akd a virus?

The genuine akd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.akd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AuthKit.framework/Versions/A/Support/akd`.

## Can I disable akd?

- Apple Account authentication, which iCloud, the App Store, Sign in with Apple and Handoff rely on. ([sir-apfelot.de](https://www.sir-apfelot.de/was-ist-akd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-61056/), reported)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does akd do?

launchd runs it as a user agent, whose service names refer to Sign in with Apple, private email and Apple Account passkeys, and as a root daemon with only two services, for authentication and anisette. Security researchers saw Safari's Apple sign-in extension hand the Touch ID check to akd.

**Starts.** On demand.

**Connected with.** Apple Account (Apple ID) sign-in, iCloud, Sign in with Apple, App Store, Handoff.

**History.** akd first appeared in 2015 with OS X 10.11 El Capitan, says a 2024 article citing forum posts.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFaceID`.
- **Entitlements:** 126, among them private user data (1), protected system storage (2), credentials and keys (12), kernel and hardware (3), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.ak.anisette.xpc`, `com.apple.ak.auth.xpc`.
- **Network:** Researchers saw akd contact gsa.apple.com during sign-in, a host Apple lists on TCP port 443 for Apple Account authentication. Its entitlements also allow Apple's push notification service.

<details><summary>All 126 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.Safari`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys**

- `com.apple.keystore.lockassertion`
- `com.apple.keystore.sik.access`
- `com.apple.private.LocalAuthentication.DTO`
- `com.apple.private.LocalAuthentication.DTO.ShortExpiration`
- `com.apple.private.LocalAuthentication.Storage`
- `com.apple.private.LocalAuthentication.Storage.BiometricLivenessFlag`
- `com.apple.private.keychain.circle.join`
- `com.apple.private.keychain.kcsharing.client`
- `com.apple.private.keychain.sysbound`
- `com.apple.private.system-keychain`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.iokit-user-client-class`
- `com.apple.security.ts.nvram-read`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.phone-number-authentication`
- `com.apple.private.ids.remotecredentials`
- `com.apple.security.network.client`

**Other**

- `AvpFairPlayUserClient.access`
- `abs-client`
- `adi-client`
- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.PairingManager.Read`
- `com.apple.PairingManager.Write`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.account.dca.fullaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.appleaccount.transparency.metadata`
- `com.apple.appletv.pbs.user-presentation-service-access`
- `com.apple.apsd.ios-device-push-token`
- `com.apple.asd.allow`
- `com.apple.asd.client`
- `com.apple.asktod`
- `com.apple.authentication-services-core.allow-authentication-request-proxying`
- `com.apple.authkit.client.internal`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.cdp.followup`
- `com.apple.cdp.recovery`
- `com.apple.cdp.statemachine`
- `com.apple.cdp.utility`
- `com.apple.cdp.walrus`
- `com.apple.coreidvd.spi`
- `com.apple.developer.associated-domains`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.devicecheckd`
- `com.apple.frontboard.debugapplications`
- `com.apple.frontboard.launchapplications`
- `com.apple.managedconfiguration.mdmd-access`
- `com.apple.mkb.usersession.info`
- `com.apple.mkb.usersession.keybagopaquedata`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nano.nanoregistry`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.se`
- `com.apple.odi.internal`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.MobileActivation`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.adid`
- `com.apple.private.applemediaservices`
- `com.apple.private.appstorecomponents`
- `com.apple.private.appstorecomponents.media-client-id`
- `com.apple.private.appstorecomponents.media-client-version`
- `com.apple.private.associated-domains`
- `com.apple.private.authentication-services.delete-passkeys-by-rpid`
- `com.apple.private.authentication-services.internal-authorization-requests`
- `com.apple.private.eligibilityd.fetchNewestPolicies`
- `com.apple.private.eligibilityd.internalState`
- `com.apple.private.eligibilityd.setInput`
- `com.apple.private.followup`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.managedclient.mdm.checkin`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.octagon`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.storagekitd.info`
- `com.apple.private.swc.system-app`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-container`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.security.ts.ipc-posix-sem`
- `com.apple.security.ts.ipc-posix-shm`
- `com.apple.security.ts.ipc-posix-shm.read-only`
- `com.apple.security.ts.nano-paired-storage.subpath.read-only`
- `com.apple.security.ts.nano-paired-storage.subpath.read-write`
- `com.apple.security.ts.nano-preference.read-only`
- `com.apple.security.ts.nano-preference.read-write`
- `com.apple.security.ts.system-info`
- `com.apple.security.ts.tmpdir`
- `com.apple.security.ts.xpc-service-name`
- `com.apple.sharing.Client`
- `com.apple.sharing.Services`
- `com.apple.sharing.Session`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.activateRemoteAlert`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.symptom_diagnostics.report`
- `com.apple.timed`
- `com.apple.usermanagerd.persona.background`
- `com.apple.usermanagerd.persona.fetch`
- `fairplay-client`
- `platform-application`
- `seatbelt-profiles`

</details>

## Management profile keys

- `allowAccountModification (com.apple.applicationaccess)`: If false, users cannot modify accounts such as Apple Accounts and internet accounts (macOS 14 or later). It is not documented to stop akd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.akd` (daemon): `/System/Library/LaunchDaemons/com.apple.akd.plist`

## Security history

- [CVE-2026-43730](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An app may be able to fingerprint the user. Apple names the component AuthKit, not this process.
- [CVE-2023-32361](https://support.apple.com/en-qa/120950), fixed in macOS Sonoma 14: An app may be able to access user-sensitive data. Apple names the component AuthKit, not this process.

## Discussion elsewhere

1. [Excessive AKD failed logins on macOS in IDR](https://discuss.rapid7.com/t/excessive-akd-failed-logins-on-macos-in-idr/37831) (Rapid7 Discuss, 2024-05-28): Admins compare akd failed-login alerts and discuss tuning the rule.

## What is missing

A supported way to turn it off, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about akd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=akd%3A%20&process=akd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22akd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
