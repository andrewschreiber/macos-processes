---
name: "Managed Background Assets Helper Service"
summary: "Helps macOS fetch extra content, called asset packs, for apps that use Apple's Managed Background Assets feature."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/ManagedBackgroundAssets.framework/Versions/A/XPCServices/Managed Background Assets Helper Service.xpc/Contents/MacOS/Managed Background Assets Helper Service"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Managed Background Assets Helper Service

Helps macOS fetch extra content, called asset packs, for apps that use Apple's Managed Background Assets feature.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apps and games that download extra content as asset packs, App Store app installs and updates, TestFlight |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about Managed Background Assets Helper Service](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Managed%20Background%20Assets%20Helper%20Service%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Managed%20Background%20Assets%20Helper%20Service%3A%20&process=Managed%20Background%20Assets%20Helper%20Service) |

## What it does

This XPC service in Apple's private ManagedBackgroundAssets framework checks whether an app uses Apple hosting, according to logs from a macOS 27.2.1 TestFlight app. It then asks the TestFlight extension, through the App Store daemon, for the URL request that fetches the download manifest.

**History.** Apple introduced Managed Background Assets and Apple hosting for asset packs at WWDC 2025. The older Background Assets framework dates from macOS 13. No source found says when this helper first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.backgroundassets.managed.helper.service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ManagedBackgroundAssets.framework/Versions/A/XPCServices/Managed Background Assets Helper Service.xpc/Contents/MacOS/Managed Background Assets Helper Service`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that rely on managed asset packs would probably fail to download or update them. (inferred)

## Why it gets busy

- An app or game with managed asset packs is being installed; essential packs download during installation, and prefetch packs can continue after it. ([documented](https://developer.apple.com/videos/play/wwdc2025/325/))
- An app in use asks for an on-demand asset pack. ([documented](https://developer.apple.com/videos/play/wwdc2025/325/))
- The system updates already downloaded asset packs in the background. ([documented](https://developer.apple.com/videos/play/wwdc2025/325/))

**Normal or not?** In one developer's macOS 27.2.1 logs, a download that resumed normally showed a trustd connection, an Apple hosting message, then a manifest request. When progress events failed to arrive, only the trustd connection appeared.

## What you can do

- If an app's content download shows no progress after a relaunch, quit and reopen the app. One developer on macOS 27.2.1 saw progress events sometimes start arriving after this. **Risk:** Does not always work; unsaved work can be lost. ([reported](https://developer.apple.com/forums/thread/859468))
- For developers: if a Mac app ignores the URL set with xcrun ba-serve url-override, update to macOS 26.4 or later. An Apple engineer said this was resolved in 26.4 beta 3. **Risk:** Full system update; addresses local testing with a mock server, not App Store downloads. ([reported](https://developer.apple.com/forums/thread/807154))

## What it can reach

- **Entitlements:** 31, among them credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections. Apple says asset packs come from Apple's servers or the developer's own server, and that all Background Assets downloads use HTTPS.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.device`, `keychain-access-groups`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `application-identifier`, `com.apple.appstored.private`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.appstored`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.fairplay.FPDI`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.private.userprofiles.read`, `com.apple.runningboard.process-state`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-container`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.daemon-container`, `com.apple.spaceattribution.private`, `com.apple.symptom_analytics.query`, `com.apple.usermanagerd.persona.fetch`, `fairplay-client`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple-hosted asset pack not found on macOS](https://developer.apple.com/forums/thread/807154) (Apple Developer Forums, 2025): Covers the feature on Macs, with logs, diagnostic commands and an Apple engineer's confirmation of a fix.
2. [statusUpdates Sometimes Emits No Events for an Already Scheduled Asset Pack Download](https://developer.apple.com/forums/thread/859468) (Apple Developer Forums, 2026): Compares this helper's logs in a working and a silent download. No reply from Apple when read.
3. [WWDC25 session 325 on Apple-Hosted Background Assets](https://developer.apple.com/videos/play/wwdc2025/325/) (Apple Developer, 2025): Apple explains download policies, hosting, storage and local testing.
4. [Background Assets](https://developer.apple.com/forums/tags/background-assets) (Apple Developer Forums): Lists current threads, including an iOS report of helper connection errors on 74 devices.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss Managed Background Assets Helper Service

Seen it use too much CPU, or know what is missing here? [Open an issue about Managed Background Assets Helper Service](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Managed%20Background%20Assets%20Helper%20Service%3A%20&process=Managed%20Background%20Assets%20Helper%20Service) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Managed%20Background%20Assets%20Helper%20Service%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managed-background-assets-helper-service.md)
