---
name: "seserviced"
summary: "Provides other software with services of the Secure Element, the protected chip area holding payment cards and similar credentials."
summary_basis: documented
path: "/usr/libexec/seserviced"
kind: agent
launchd_labels: ["com.apple.seserviced"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# seserviced

Provides other software with services of the Secure Element, the protected chip area holding payment cards and similar credentials.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/seserviced)

## Is seserviced a virus?

The genuine seserviced is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.secureelementservice"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/seserviced`.

## Can I disable seserviced?

- Software relying on it would probably lose Secure Element services, with Apple Pay and Wallet credentials the likely candidates, but no source confirms the effect on a Mac. (inferred)

## What does seserviced do?

Apple's man page says this launchd agent of the logged-in user must not be invoked directly. Its entitlements cover payment cards, NFC, Bluetooth, nearby interaction, HomeKit and car pairing, which suggests a role in Wallet cards and digital keys, but Apple does not describe which it handles on a Mac.

**Starts.** On demand.

**Connected with.** Probably Apple Pay and Wallet (from its payment and card entitlements), Probably digital car keys and home keys (from its CarKit and HomeKit entitlements).

**History.** The macOS 27.3 man page is dated November 29, 2022; the process's first macOS version is not known.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, `kTCCServiceWillow`.
- **Entitlements:** 95, among them private user data (3), protected system storage (2), security controls (1), credentials and keys (4), kernel and hardware (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.seserviced`, `com.apple.seserviced.sereservation.client`.

<details><summary>All 95 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage**

- `com.apple.private.security.storage.SecureElementService`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Security controls**

- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.remotecredentials`
- `com.apple.security.network.client`

**Other**

- `allow-softwareupdated`
- `application-identifier`
- `com.apple.BTServer.allowLEConnectionHandleQuery`
- `com.apple.CommCenter.fine-grained`
- `com.apple.NPKCompanionAgent.client`
- `com.apple.aop.rose.controller.admin`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.bluetooth.custom.properties.writable`
- `com.apple.bluetooth.pairedInfoSecurity`
- `com.apple.bluetooth.system`
- `com.apple.cards.all-access`
- `com.apple.developer.hardened-process`
- `com.apple.developer.homekit`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.feedbackd.client-forms`
- `com.apple.frontboard.launchapplications`
- `com.apple.internal.seserviced.all.endpoints.and.cas`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.nearbyd.diagnostics`
- `com.apple.nearbyd.xpc`
- `com.apple.nearbyinteraction.background`
- `com.apple.nfcd.event.notification`
- `com.apple.nfcd.hce`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.credential.manager`
- `com.apple.nfcd.session.fieldOperations`
- `com.apple.nfcd.session.lpemConfig`
- `com.apple.nfcd.session.se`
- `com.apple.nfcd.session.trust`
- `com.apple.payment.all-access`
- `com.apple.peerpayment.all-access`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applesse.allow`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.carkit.pairing`
- `com.apple.private.ckks`
- `com.apple.private.credential-state-access`
- `com.apple.private.homekit`
- `com.apple.private.homekit.home-location`
- `com.apple.private.homekit.location`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.octagon`
- `com.apple.private.octagon.secureelement`
- `com.apple.private.seserviced.sereservation.client`
- `com.apple.runningboard.private.se.credential`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.seserviced`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.identity-services-client`
- `com.apple.security.ts.ipc-posix-sem`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.read-factory-files`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.seld.tsmmanager`
- `com.apple.seserviced.SESUIServiceApp.session`
- `com.apple.seserviced.seendpoints`
- `com.apple.seserviced.seendpoints.certificateauthorities`
- `com.apple.softposreaderd`
- `com.apple.softposreaderd.provision`
- `com.apple.springboard.monitorAppSwitcherUserQuit`
- `com.apple.springboard.remote-alert`
- `com.apple.sts.xpcservice.client`
- `com.apple.wallet.application-authorization`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.seserviced` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.seserviced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [J's Entitlement DataBase](https://newosxbook.com/ent.php?exec=seserviced&osVer=iOS18) (newosxbook.com): Lists iOS 18 entitlements with values, including storage paths and key sharing topics; macOS values may differ.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about seserviced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=seserviced%3A%20&process=seserviced) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22seserviced%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
