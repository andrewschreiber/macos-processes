---
name: "bookassetd"
summary: "Probably the background agent that downloads Apple Books purchases and manages the book files."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/BookLibraryCore.framework/Support/bookassetd"
kind: agent
launchd_labels: ["com.apple.bookassetd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bookassetd

Probably the background agent that downloads Apple Books purchases and manages the book files.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apple Books app, Book Store purchases and downloads, Audiobooks in Books, Automatic download of new book purchases |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about bookassetd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bookassetd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bookassetd%3A%20&process=bookassetd) |

## What it does

It runs as the logged-in user, offers the Mach service com.apple.ibooks.BLService, and has entitlements for media downloads, in-app payments, Apple Accounts and iCloud containers. A security researcher who studied the iOS version described it as managing the download and handling of iBooks on the device.

**History.** In November 2025 a researcher described a sandbox escape using the iOS version, on iOS 26.2 beta 1 and earlier; the post does not list macOS as affected.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.bookassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BookLibraryCore.framework/Support/bookassetd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- With iOS run on an Android phone (iDroid), a developer reported that disabling it stopped Apple Books from opening local EPUBs. No macOS test was found. ([reported](https://github.com/tiann/iDroid/pull/2015))
- Probably book and audiobook downloads in Books. (inferred)

## Why it gets busy

- Probably when books or audiobooks download, including purchases from other devices if automatic downloads are on. (inferred)
- Probably when macOS runs low on space and asks it to free Books cache, since it registers a cache\_delete service. (inferred)

## What you can do

- If it seems to download unrequested books, open Books \> Settings \> General and turn off "Download new purchases automatically". **Risk:** Books bought on other devices must be downloaded by hand. ([inferred](https://support.apple.com/en-my/guide/books/ibks888f2d84/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFaceID`, media library.
- **Entitlements:** 44, among them private user data (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.bookassetd`, `com.apple.ibooks.BLService`, `com.apple.mobile.cache_delete_ibooks`, `com.apple.usernotifications.delegate.com.apple.iBooksX`.
- **Network:** Probably connects to Apple's store, download and push servers, and may use a local network content cache, since it links AssetCacheServices. This is inferred from its entitlements, frameworks and Mach services.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.icloud-container-identifiers`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cfnetwork.har-capture-amp`, `com.apple.private.ids.remoteurlconnection`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.asd.client`, `com.apple.authkit.client.private`, `com.apple.cards.all-access`, `com.apple.developer.pass-type-identifiers`, `com.apple.developer.ubiquity-container-identifiers`, `com.apple.iBooks.BDSService.private`, `com.apple.mobileactivationd.spi`, `com.apple.odi.internal`, `com.apple.payment.all-access`, `com.apple.payment.amp-card-enrollment`, `com.apple.payment.card-on-file`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.MobileContainerManager.stageSharedContent`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.biometrickit.allow-default`, `com.apple.private.bmk.allow`, `com.apple.private.bookkit`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.fpsd.client`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.in-app-payments`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.nsurlsession.media-asset-download.can-specify-destination-url`, `com.apple.private.nsurlsession.perform-media-downloads`, `com.apple.private.nsurlsession.set-task-priority`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.system-groups`, `com.apple.symptom_analytics.query`

</details>

## Management profile keys

- `allowBookstore`: If false, removes the Book Store tab from Books. Listed for macOS 15.0 and later. Apple does not say it stops bookassetd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowBookstoreErotica`: If false, blocks download of Apple Books media tagged as erotica. Listed for macOS 15.0 and later. Apple does not name bookassetd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.bookassetd` (agent): `/System/Library/LaunchAgents/com.apple.bookassetd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fwprep: keep com.apple.bookassetd on demand for Apple Books](https://github.com/tiann/iDroid/pull/2015) (GitHub, 2026-12-14): Reports that Books could not open local EPUBs with this service disabled, in iOS 27 run on an Android phone.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss bookassetd

Seen it use too much CPU, or know what is missing here? [Open an issue about bookassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bookassetd%3A%20&process=bookassetd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bookassetd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bookassetd.md)
