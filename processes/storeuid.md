---
name: "storeuid"
summary: "Shows App Store windows for other apps, such as rating prompts. Part of Apple's private CommerceKit framework."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeuid.app/Contents/MacOS/storeuid"
kind: agent
launchd_labels: ["com.apple.storeuid"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storeuid

Shows App Store windows for other apps, such as rating prompts. Part of Apple's private CommerceKit framework.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store, In-app ratings and reviews, App Store receipts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about storeuid](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeuid%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeuid%3A%20&process=storeuid) |

## What it does

It runs as a launchd agent for the logged-in user. Its entitlements cover App Store accounts and the installation of Mac App Store receipts.

**History.** In August 2025 a developer reported that, after updating to macOS 15.6, window lists showed storeuid with normal but invisible windows. The thread does not mention a fix.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storeuid"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CommerceKit.framework/Versions/A/Resources/storeuid.app/Contents/MacOS/storeuid`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Rating and review windows would probably not appear. ([inferred](https://furnacecreek.org/blog/2024-04-14-how-to-prevent-background-mac-app-store-rating-windows))

## Why it gets busy

- An app asks for a rating or review. ([reported](https://furnacecreek.org/blog/2024-04-14-how-to-prevent-background-mac-app-store-rating-windows))
- A sandbox app under development has no receipt, and storeuid tries to fetch one. ([reported](https://developer.apple.com/forums/thread/707259), not rechecked)

## What you can do

- To stop rating prompts, open the App Store app, choose App Store \> Settings, and turn off In-App Ratings & Reviews. **Risk:** Apps can no longer request feedback this way. ([documented](https://support.apple.com/guide/app-store/change-app-store-settings-mchlp2257/mac))
- For developers: if the rating window opens behind your app on macOS 14 or later, call NSApp.yieldActivation(toApplicationWithBundleIdentifier: "com.apple.storeuid") before requesting the review. **Risk:** Apple could change this private bundle identifier. ([reported](https://furnacecreek.org/blog/2024-04-14-how-to-prevent-background-mac-app-store-rating-windows))

## What it can reach

- **Entitlements:** 17, among them credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storeagent.storekit`, `com.apple.storeuid`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.appstored.iap-info`, `com.apple.authkit.authorization-bundle-identifier-proxy`, `com.apple.authkit.client.internal`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.adid`, `com.apple.private.applemediaservices`, `com.apple.private.commercekit.appstore`, `com.apple.private.domain-extension`, `com.apple.private.fairplay.FPDI`, `com.apple.private.mas-receipt-installer`, `com.apple.private.storedownloadd.customdownloadpath`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.storeuid` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.storeuid.plist`

## Security history

- [CVE-2014-4499](https://support.apple.com/en-us/103323), fixed in OS X Yosemite 10.10.2: An attacker with access to a system may be able to recover Apple ID credentials. Apple's entry names the App Store process, not storeuid. Apple names the component CommerceKit Framework, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How to prevent background Mac App Store rating windows](https://furnacecreek.org/blog/2024-04-14-how-to-prevent-background-mac-app-store-rating-windows) (Furnace Creek Software, 2024-04-14): Explains why rating windows can open in the background since macOS Sonoma, with a code fix.
2. [storeuid Process Incorrectly Appearing as Frontmost Window](https://developer.apple.com/forums/thread/795825) (Apple Developer Forums, 2025-08): Useful if a window manager or script picks up storeuid. Apple staff only requested a bug report.
3. [In-app purchase fail to get receipts and macos says application damaged](https://developer.apple.com/forums/thread/707259) (Apple Developer Forums): Console output from a failed receipt request, where macOS then reports the app as damaged.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss storeuid

Seen it use too much CPU, or know what is missing here? [Open an issue about storeuid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storeuid%3A%20&process=storeuid) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storeuid%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storeuid.md)
