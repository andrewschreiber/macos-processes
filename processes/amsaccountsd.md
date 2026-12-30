---
name: "amsaccountsd"
summary: "Probably looks after the signed-in user's Apple media account, used for the App Store and other media services, and syncs its state."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleMediaServices.framework/Resources/amsaccountsd"
kind: agent
launchd_labels: ["com.apple.amsaccountsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# amsaccountsd

Probably looks after the signed-in user's Apple media account, used for the App Store and other media services, and syncs its state.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | App Store, Apple media account sign-in, In-app purchases |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about amsaccountsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsaccountsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsaccountsd%3A%20&process=amsaccountsd) |

## What it does

This launchd agent in Apple's private AppleMediaServices framework runs as the logged-in user and starts at load, so it can be present before any store app is opened. Its entitlements also cover in-app purchase information and payment cards, but Apple has no man page for it and its exact duties are not publicly documented.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.amsaccountsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleMediaServices.framework/Resources/amsaccountsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.4 MB |
| CPU time, idle desktop | 0.04 s in 30 minutes, 0.32 s in the first hour after startup |
| Wakeups, idle desktop | 260 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably media account sign-in, account updates and store app purchases, but no source we found tested this. (inferred)
- One user blocked network access for many daemons, including this one, and saw no critical loss at that time. The effect of blocking it alone was not reported. ([reported](https://discuss.privacyguides.net/t/blocked-internet-access-to-macos-daemons-agents/12223))

## Why it gets busy

- Probably wakes on an Apple push message, as its launchd job registers Mach services for Apple Push Notification service. (inferred)
- Probably works when a media account changes or syncs with another device. Its launchd job has a wake service named for account sync. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFaceID`, `kTCCServiceLiverpool`, `kTCCServiceWillow`.
- **Entitlements:** 98, among them private user data (1), protected system storage (2), credentials and keys (4), kernel and hardware (3), Network and iCloud (19). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.amsaccountsd.multiuser`, `com.apple.amsprivateidentifiers`, `com.apple.aps.amsaccountsd`.
- **Network:** Its entitlements and launchd job point to Apple Push Notification service and CloudKit. It probably also contacts Apple's account and store servers. No source we found lists its host names.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppleMediaServices`, `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `com.apple.keystore.absinthe`, `com.apple.keystore.sik.access`, `com.apple.private.LocalAuthentication.CallerName`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.FairPlayIOKitUserClient.access`, `com.apple.private.ProvInfoIOKitUserClient.access`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.developer.networking.wifi-info`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cfnetwork.har-capture-amp`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.phone-number-authentication`, `com.apple.security.network.client`

**Other:** `adi-client`, `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.appleidauthentication.defaultaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.application-identifier`, `com.apple.appstored.iap-info`, `com.apple.asd.client`, `com.apple.authkit.client.internal`, `com.apple.cards.all-access`, `com.apple.carousel.onWristMonitor.actions`, `com.apple.companion-authentication.store-purchase`, `com.apple.coreidvd.digital-presentment.firstpartyclient`, `com.apple.coreidvd.document-upload`, `com.apple.coretelephony.Identity.get`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.developer.in-app-identity-presentment`, `com.apple.developer.in-app-identity-presentment.merchant-identifiers`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.info`, `com.apple.nfcd.session.se`, `com.apple.odi.internal`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.payment.card-on-file`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.amsondevicestoraged`, `com.apple.private.applemediaservices`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.eligibilityd.forceDomain`, `com.apple.private.eligibilityd.forceDomainSet`, `com.apple.private.eligibilityd.resetAllDomains`, `com.apple.private.eligibilityd.resetDomain`, `com.apple.private.eligibilityd.setInput`, `com.apple.private.followup`, `com.apple.private.homekit`, `com.apple.private.homekit.multi-user.setup`, `com.apple.private.ignore-preferences-size-limits`, `com.apple.private.in-app-payments`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.ts`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-group-containers`, `com.apple.security.ts.tmpdir`, `com.apple.springboard.remote-alert`, `com.apple.telephonyutilities.callservicesd`, `com.apple.watchlist.private`, `fairplay-client`, `platform-application`

</details>

## launchd jobs

- `com.apple.amsaccountsd` (agent): `/System/Library/LaunchAgents/com.apple.amsaccountsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Crash report for amsaccountsd in a simulator (forum attachment)](https://developer.apple.com/forums/content/attachment/1ff4a256-5429-43ba-8ae2-3955d284fa48) (Apple Developer Forums, 2025-10-02): Raw report from macOS 15.7.1. The Simulator's copy was killed after it did not exit in time.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss amsaccountsd

Seen it use too much CPU, or know what is missing here? [Open an issue about amsaccountsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsaccountsd%3A%20&process=amsaccountsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsaccountsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/amsaccountsd.md)
