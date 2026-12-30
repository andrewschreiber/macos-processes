---
name: "passd"
summary: "Apple's background service that manages Apple Pay and Wallet passes for Safari, apps and System Settings."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/PassKitCore.framework/passd"
kind: agent
launchd_labels: ["com.apple.passd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# passd

Apple's background service that manages Apple Pay and Wallet passes for Safari, apps and System Settings.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/passd)

## Why it gets busy

- An Apple Pay purchase in Safari. A Mac log shows passd checking the Secure Element state and account data while the payment sheet is open. ([developer.apple.com](https://developer.apple.com/forums/content/attachment/774ba4af-484e-4495-ba5a-4532e0437c77), reported)
- iCloud account changes. The same log shows repeated change notices and a failed cloud store setup with "Wallet dataclass disabled". ([developer.apple.com](https://developer.apple.com/forums/content/attachment/774ba4af-484e-4495-ba5a-4532e0437c77), reported)

## What you can do

- If Apple Pay is off because security settings were modified, install macOS updates. Then, in System Settings \> General \> Software Update, click the info button next to Automatic Updates and turn on system data and security updates. **Risk:** Needs a restart. If the option is already on, Apple says to turn it off and on again, then restart. ([support.apple.com](https://support.apple.com/HT209016), documented)
- Run csrutil status, csrutil authenticated-root status and DevToolsSecurity -status. An Apple engineer says Apple Pay cannot work with a broken system volume seal, and that Developer Mode disables it. **Risk:** The commands are read-only. Turning Developer Mode off can affect debugging tools. ([developer.apple.com](https://developer.apple.com/forums/thread/828090), reported)
- If Apple Pay is disabled, read the log: log show --predicate 'subsystem == "com.apple.passd"' --last 1h --info --debug **Risk:** Changes nothing. Output can hold account or payment details, so review it before sharing. ([developer.apple.com](https://developer.apple.com/forums/thread/828090), reported)

## Is passd a virus?

The genuine passd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.passd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PassKitCore.framework/passd`.

## Can I disable passd?

- Apple Pay and Wallet operations on the Mac, according to the man page. (documented)
- Probably also payments that start on the Mac and finish on an iPhone or Apple Watch, through its payment-continuity service. (inferred)

**Supported way to turn it off.** No single switch was found. For iCloud cards: System Settings \> your name \> iCloud \> See All \> Wallet. To stop Mac payments through an iPhone, turn off Allow Payments on Mac in the iPhone's Wallet & Apple Pay settings.

## What does passd do?

It runs as a launchd agent for the logged-in user, and its man page says users cannot use it directly. Its Mach services cover the pass library, in-app payment, payment continuity, a cloud store and push messages, and its entitlements include NFC and Secure Element access.

**Starts.** On demand.

**Connected with.** Apple Pay in Safari and apps, Wallet & Apple Pay in System Settings, Wallet sync in iCloud, Paying on the Mac with an iPhone or Apple Watch.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.3 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.89 s in the first hour after startup |
| Wakeups, idle desktop | 62 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 87, among them private user data (2), protected system storage (1), credentials and keys (10), kernel and hardware (1), Network and iCloud (19). They show what it may do, not what it does.
- **Mach services:** 15, for example `com.apple.passd.account`, `com.apple.passd.aps`, `com.apple.passd.assertions`.
- **Network:** A 2025 Mac log shows a configuration address on smp-device-content.apple.com and a check of supported payment regions. Entitlements also cover iCloud (CloudKit) and Apple push notifications. No full host list was found.

<details><summary>All 87 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.device.uuid`
- `com.apple.keystore.sik.access`
- `com.apple.private.LocalAuthentication.CallerName`
- `com.apple.private.LocalAuthentication.DTO`
- `com.apple.private.LocalAuthentication.DTO.FallbackToNoAuth`
- `com.apple.private.LocalAuthentication.Storage`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.keychain.sysbound`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-development-container-identifiers`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.developer.networking.multicast`
- `com.apple.icloud.findmydeviced.access`
- `com.apple.icloud.findmydeviced.findmydevice-user-agent.access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.phone-number-authentication`
- `com.apple.private.network.intcoproc.restricted`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.server`

**Other**

- `NSBonjourServices`
- `com.apple.CommCenter.fine-grained`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.appleidauthentication.defaultaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.ap.adservicesd.statusconditionclient.allow_write`
- `com.apple.application-identifier`
- `com.apple.asd.allow`
- `com.apple.asd.client`
- `com.apple.authkit.client.internal`
- `com.apple.cdp.utility`
- `com.apple.developer.hardened-process`
- `com.apple.finance.private`
- `com.apple.finance.store`
- `com.apple.imagent`
- `com.apple.internal.seserviced.all.endpoints.and.cas`
- `com.apple.internal.seserviced.fido`
- `com.apple.internal.seserviced.ptattestation`
- `com.apple.locationd.spectator`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.radio.powertoggle`
- `com.apple.nfcd.session.ecommerce`
- `com.apple.nfcd.session.fieldOperations`
- `com.apple.nfcd.session.peerpayment`
- `com.apple.nfcd.session.reader.internal`
- `com.apple.nfcd.session.se`
- `com.apple.nfcd.session.trust`
- `com.apple.nfcd.singleUser`
- `com.apple.odi.internal`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applesse.allow`
- `com.apple.private.biometrickit.allow-default`
- `com.apple.private.ckks`
- `com.apple.private.corerecents`
- `com.apple.private.familycircle`
- `com.apple.private.octagon`
- `com.apple.private.rtcreportingd`
- `com.apple.private.seserviced.sereservation.client`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.system-groups`
- `com.apple.seld.tsmmanager`
- `com.apple.seserviced.key`
- `com.apple.seserviced.kmlXpcService`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Services`

</details>

## Files

- `~/Library/Passes/passes23.sqlite`: PassKit database. Researchers report that it holds Apple Pay transactions synced from the iPhone. ([source](https://cmdresearch.org/posts/privacy-thats-iphone-not-your-mac/))
- `~/Library/Passes/Cards/`: Pass bundles, each with a pass.json file. ([source](https://cmdresearch.org/posts/privacy-thats-iphone-not-your-mac/))

## Management profile keys

- `SkipSetupItems: Payment`: Skips the Apple Pay pane in Setup Assistant on macOS 10.12.4 and later. It is described only as skipping setup. ([source](https://raw.githubusercontent.com/apple/device-management/release/other/skipkeys.yaml))

## launchd jobs

- `com.apple.passd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.passd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple Pay disabled after 26.6 beta update](https://developer.apple.com/forums/thread/828090) (Apple Developer Forums, 2026): An Apple engineer lists security checks and the log command for a disabled Apple Pay.
2. [Privacy. That's iPhone. Not your Mac.](https://cmdresearch.org/posts/privacy-thats-iphone-not-your-mac/) (cmdresearch, 2026-11-05): Researchers report that Wallet data on a Mac can be read without access checks. Apple identified no vulnerability.
3. [Log of a failed Apple Pay payment in Safari on a Mac](https://developer.apple.com/forums/content/attachment/774ba4af-484e-4495-ba5a-4532e0437c77) (Apple Developer Forums, 2025): Raw log of passd before, during and after a failed payment.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about passd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=passd%3A%20&process=passd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22passd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
