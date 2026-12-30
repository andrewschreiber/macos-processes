---
name: "ReceiptInstaller"
summary: "Probably writes the App Store receipt, a signed proof of purchase, into a Mac app's bundle when another App Store process asks."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/ReceiptInstaller"
kind: daemon
launchd_labels: ["com.apple.storereceiptinstaller"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ReceiptInstaller

Probably writes the App Store receipt, a signed proof of purchase, into a Mac app's bundle when another App Store process asks.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Mac App Store apps, App Store receipts, Receipt refresh and testing by app developers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ReceiptInstaller](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReceiptInstaller%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReceiptInstaller%3A%20&process=ReceiptInstaller) |

## What it does

Part of Apple's private CommerceKit framework, it is run as root by launchd under the job com.apple.storereceiptinstaller and reached through a Mach service of the same name. The 2020 developer logs name storeuid, not ReceiptInstaller, as the process that reported the error.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReceiptInstaller"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/ReceiptInstaller`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably new or refreshed receipts would not reach the app bundle, and apps that check them could treat the purchase as not valid. (inferred)

## Why it gets busy

- Probably when an App Store app is installed or updated, or an app requests a new receipt. (inferred)

## What you can do

- If a receipt fetch fails with NSCocoaErrorDomain 512 and "Cross-device link", move the app or its Xcode build folder to the startup volume and retry. **Risk:** Scripts, shortcuts or build settings using the old location need an update. Reports date from 2020 to 2023. ([reported](https://github.com/bizz84/SwiftyStoreKit/issues/604))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppBundles`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storereceiptinstaller`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## Files

- `/System/Library/Caches/com.apple.receiptInstaller/`: Receipt staging folder, seen in developer error logs from 2020. Not confirmed for current macOS versions. ([source](https://forum.xojo.com/t/app-store-debugging-receipt/56806))
- `<App>.app/Contents/_MASReceipt/`: Holds an App Store app's receipt. The same logs show it being updated. ([source](https://forum.xojo.com/t/app-store-debugging-receipt/56806))

## launchd jobs

- `com.apple.storereceiptinstaller` (daemon): `/System/Library/LaunchDaemons/com.apple.storereceiptinstaller.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Verify receipt Failed: networkError, Issue \#604](https://github.com/bizz84/SwiftyStoreKit/issues/604) (GitHub, 2020-12-18): Full error text, and two later users who fixed it by moving the build folder.
2. [App Store Debugging Receipt](https://forum.xojo.com/t/app-store-debugging-receipt/56806) (Xojo Programming Forum, 2020-09-08): A Catalina storeuid log showing the staging folder and the failure on a separate volume.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss ReceiptInstaller

Seen it use too much CPU, or know what is missing here? [Open an issue about ReceiptInstaller](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReceiptInstaller%3A%20&process=ReceiptInstaller) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReceiptInstaller%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/receiptinstaller.md)
