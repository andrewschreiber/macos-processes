---
name: "financed"
summary: "Background part of Apple's FinanceKit framework that helps passd manage Apple Pay and Wallet operations."
summary_basis: documented
path: "/System/Library/Frameworks/FinanceKit.framework/financed"
kind: agent
launchd_labels: ["com.apple.financed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# financed

Background part of Apple's FinanceKit framework that helps passd manage Apple Pay and Wallet operations.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Wallet & Apple Pay settings, Order tracking in Wallet, Apple Pay, Apple Card and Apple Cash |
| macOS versions | 13, 14, 15, 26, 27. In 13 at `/System/Library/PrivateFrameworks/FinanceKit.framework/financed` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about financed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22financed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=financed%3A%20&process=financed) |

## What it does

It runs as a launchd agent for the logged-in user, who cannot use it directly, and FinanceKit covers on-device financial data, Apple Cash, Apple Card and Wallet orders. Its Mach service names suggest that it also hosts the finance store and bank connections, but Apple does not document that.

**History.** The man page is dated October 13, 2020, and macOS 13.6.5 already includes financed. The first macOS version that had it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.financed"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/FinanceKit.framework/financed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.49 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably order tracking: Wallet orders may not be added or updated. (inferred)
- Probably some Apple Pay and Wallet operations, because passd relies on it. (inferred)

**Supported way to turn it off.** System Settings \> Wallet & Apple Pay \> Add Orders to Wallet controls only whether Apple Pay orders made on the Mac appear on your iPhone. No documented switch turns off financed.

## Why it gets busy

- A merchant updates a tracked order. A developer's iPhone logs show financed receiving the push; this is not confirmed on a Mac. ([reported](https://developer.apple.com/forums/topics/app-and-system-services/app-and-system-services-apple-pay?page=2), not rechecked)
- Probably syncing through iCloud, as it holds CloudKit entitlements. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 60, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.financed`, `com.apple.aps.financed.store`, `com.apple.financed.service.bankconnect`.
- **Network:** Probably Apple's push notification service and iCloud, based on its entitlements. Apple says merchants provide order packages through their own web service.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-development-container-identifiers`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.network.server`, `com.apple.security.ts.cloudkit-client`

**Other:** `ExtractedMailReceiptsMirroring`, `ExtractedOrderEmailCleanup`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.asd.client`, `com.apple.authkit.client.internal`, `com.apple.businessservicesd.businessmetadata`, `com.apple.cards.all-access`, `com.apple.finance.private`, `com.apple.financekit.finhealth-insights.host`, `com.apple.financekit.maps-insights.host`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.odi.internal`, `com.apple.payment.all-access`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.dark-wake-push`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.secure-apsclientv2`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.ts.geoservices`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.mobile-keybag-access`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `com.apple.trustkit.frauddefensed`, `platform-application`

</details>

## launchd jobs

- `com.apple.financed` (agent): `/System/Library/LaunchAgents/com.apple.financed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Wallet Orders updates arrive hours late even though the push reaches the device](https://developer.apple.com/forums/topics/app-and-system-services/app-and-system-services-apple-pay?page=2) (Apple Developer Forums, 2026): Forum list with the post (thread 854555). Timed iPhone logs show financed receiving an order push without fetching the order.
2. [financed(8) - macOS 13.6.5 Manual Pages](https://man.freebsd.org/cgi/man.cgi?query=financed&sektion=8&manpath=macOS+13.6.5) (FreeBSD Manual Pages): Apple's man page online, showing the process was already in macOS 13.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss financed

Seen it use too much CPU, or know what is missing here? [Open an issue about financed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=financed%3A%20&process=financed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22financed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/financed.md)
