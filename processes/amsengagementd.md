---
name: "amsengagementd"
summary: "Probably handles messages, badges and shared account data for Apple media services like the App Store and Apple Music; undocumented by Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleMediaServicesUI.framework/amsengagementd"
kind: agent
launchd_labels: ["com.apple.amsengagementd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# amsengagementd

Probably handles messages, badges and shared account data for Apple media services like the App Store and Apple Music; undocumented by Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Store, Apple Music, Apple TV, Apple News, Podcasts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about amsengagementd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsengagementd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsengagementd%3A%20&process=amsengagementd) |

## What it does

This launchd agent in the private AppleMediaServicesUI framework runs as the logged-in user and offers services named for engagement, media catalog sync, a server data cache and universal links. Its entitlements, which show only what it can reach, also cover Apple accounts, Family Sharing and Game Center.

**History.** Present by macOS Ventura: a February 2023 Eclectic Light Company article lists it among 27 subsystems that Ventura gives access to CloudKit.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.amsengagementd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleMediaServicesUI.framework/amsengagementd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 26 MB |
| CPU time, idle desktop | 0.05 s in 30 minutes, 4.05 s in the first hour after startup |
| Wakeups, idle desktop | 262 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 69, among them private user data (1), protected system storage (2), credentials and keys (3), Network and iCloud (17). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.amsengagementd`, `com.apple.xpc.amsengagementd`, `com.apple.xpc.amsmediacatalogsync`, `com.apple.xpc.amsserverdatacacheservice`, `com.apple.xpc.amsuniversallinks`.
- **Network:** Its launchd job and entitlements point to Apple's push notification service, CloudKit and probably Apple's media service servers. We found no source for the host names. In 2023 a user reported that a firewall caught it trying to reach the internet.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppleMediaServices`, `com.apple.rootless.storage.amsengagementd`

**Credentials and keys:** `com.apple.keystore.absinthe`, `com.apple.keystore.sik.access`, `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-extended-share-access`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cfnetwork.har-capture-amp`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.phone-number-authentication`, `com.apple.private.network.socket-delegate`, `com.apple.security.ts.cloudkit-client`

**Other:** `adi-client`, `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.appletv.pbs.user-presentation-service-access`, `com.apple.application-identifier`, `com.apple.appstored.private`, `com.apple.authkit.client.internal`, `com.apple.coretelephony.Identity.get`, `com.apple.fitcore`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.locationd.effective_bundle`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.accounts.allaccounts`, `com.apple.private.amsondevicestoraged`, `com.apple.private.applemediaservices`, `com.apple.private.applemediaservices.engagement.extension`, `com.apple.private.appstored`, `com.apple.private.canModifyAppLinkPermissions`, `com.apple.private.familycircle`, `com.apple.private.followup`, `com.apple.private.game-center`, `com.apple.private.kvs.ignore-quota`, `com.apple.private.mobilestoredemo.enabledemo`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.nsurlsession.impersonatev`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.swc.additional-service-details-provider`, `com.apple.private.ts`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.jetengine`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`, `com.apple.security.hardened-process.checked-allocations.soft-mode`, `com.apple.security.hardened-process.enhanced-security-version-string`, `com.apple.springboard.remote-alert`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.amsengagementd` (agent): `/System/Library/LaunchAgents/com.apple.amsengagementd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [amsengagementd on macOS: Network Use and Safety](https://bytetally.app/en/process/amsengagementd/) (Bytetally, 2026-08-08): Explains its network use from the service configuration and sandbox profile. The publisher sells a network monitor.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss amsengagementd

Seen it use too much CPU, or know what is missing here? [Open an issue about amsengagementd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=amsengagementd%3A%20&process=amsengagementd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22amsengagementd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/amsengagementd.md)
