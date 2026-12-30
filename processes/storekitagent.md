---
name: "storekitagent"
summary: "Background agent for StoreKit, Apple's framework for in-app purchases and App Store features, contacted when apps load products or check purchases."
summary_basis: documented
path: "/System/Library/Frameworks/StoreKit.framework/Support/storekitagent"
kind: agent
launchd_labels: ["com.apple.storekitagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storekitagent

Background agent for StoreKit, Apple's framework for in-app purchases and App Store features, contacted when apps load products or check purchases.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | In-app purchases, App subscriptions, Restore Purchases in apps, App Store, StoreKit testing in Xcode |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about storekitagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storekitagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storekitagent%3A%20&process=storekitagent) |

## What it does

Apple's man page says only that it provides support for StoreKit. It is a launchd agent for the logged-in user, reached through the Mach service com.apple.storekitagent, with entitlements that also cover Apple Account access and payments.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storekitagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/StoreKit.framework/Support/storekitagent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps get error 4097, "connection to service named com.apple.storekitagent". Developers report that StoreKit calls then fail and purchases are unavailable in the app. ([reported](https://developer.apple.com/forums/thread/724084))

## Why it gets busy

- An app syncs purchases or lists transactions, according to app error logs. ([reported](https://developer.apple.com/forums/thread/724084))

## What you can do

- For developers: if a TestFlight build still acts as if it is in the Xcode purchase environment, run: killall -9 storekitagent. One developer reported that this worked. **Risk:** Forced quit; a purchase or restore in progress in any app may fail. Not confirmed by Apple. ([reported](https://developer.apple.com/forums/thread/731028))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 50, among them private user data (1), protected system storage (1), credentials and keys (2), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.storekitservice`, `com.apple.storekit.configuration.xpc`, `com.apple.storekitagent`, `com.apple.storekitservice.sim2host`.
- **Network:** Probably connects to Apple's App Store servers for product and purchase data. It has the network client entitlement and registers a push service name (com.apple.aps.storekitservice), but no source found lists its hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cfnetwork.har-capture-amp`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `FairPlay-Classic-Client`, `adi-client`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.appstored.octane`, `com.apple.authkit.authorization-bundle-identifier-proxy`, `com.apple.authkit.client.internal`, `com.apple.coretelephony.Identity.get`, `com.apple.lsapplicationproxy.deviceidentifierforvendor`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.payment.card-on-file`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileContainerManager.deleteContainerContent`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.appstored`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.coreservices.canUseDeviceEncryptionService`, `com.apple.private.fairplay.FPDI`, `com.apple.private.fpsd.client`, `com.apple.private.in-app-payments`, `com.apple.private.kvs.ignore-quota`, `com.apple.private.nsurlsession-allow-override-connection-pool`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.nsurlsession.set-task-priority`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.store.privileged.task`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.system-container`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_analytics.query`

</details>

## launchd jobs

- `com.apple.storekitagent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.storekitagent.plist`

## Security history

- [CVE-2025-31242](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: An app may be able to access sensitive user data. Apple names the component StoreKit, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iOS-on-macOS app receipt not saved in recent macOS versions](https://developer.apple.com/forums/thread/730374) (Apple Developer Forums): A developer traces broken purchases in an iOS app on Mac to a sandbox denial when writing the receipt.
2. [Runtime error when using StoreKit 2](https://developer.apple.com/forums/thread/724084) (Apple Developer Forums, 2023): Two developers show error logs from Mac customers whose purchases stopped working. No confirmed cause.
3. [macOS TestFlight app using Xcode environment for IAP](https://developer.apple.com/forums/thread/731028) (Apple Developer Forums, 2023): A TestFlight app seems stuck in the Xcode purchase environment. Others report similar localhost errors. Restarting or killing the agent helped some.
4. [NSCocoaErrorDomain 4097: connection to service named com.apple.storekitagent](https://developer.apple.com/forums/thread/743789) (Apple Developer Forums): Users try several workarounds for the 4097 connection error.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss storekitagent

Seen it use too much CPU, or know what is missing here? [Open an issue about storekitagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storekitagent%3A%20&process=storekitagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storekitagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storekitagent.md)
