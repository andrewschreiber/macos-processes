---
name: "adprivacyd"
summary: "Manages privacy for Apple's own advertising and handles opting out of targeted ads."
summary_basis: documented
path: "/usr/libexec/adprivacyd"
kind: agent
launchd_labels: ["com.apple.ap.adprivacyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# adprivacyd

Manages privacy for Apple's own advertising and handles opting out of targeted ads.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule |
| Connected with | Personalized Ads setting, Mac App Store, Apple News, Stocks |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about adprivacyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22adprivacyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=adprivacyd%3A%20&process=adprivacyd) |

## What it does

launchd runs it as an agent for the logged-in user, with Mach services for opt-out, attribution, an ID manager and push messages. Its entitlements include Apple Account data, and the related setting covers ads in Apple's own apps, not on websites.

**History.** The man page is dated July 2, 2018, and an October 2018 Jamf Community post includes the process in a Limit Ad Tracking script.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ap.adprivacyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/adprivacyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the opt-out from targeted ads, which the man page assigns to this daemon. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Apple Advertising \> Personalized Ads turns off ad targeting. It is not documented to stop the process.

## Why it gets busy

- Probably periodic updates of ad segment data, as a published com.apple.AdLib preferences listing has adprivacyd segment interval keys. ([inferred](https://github.com/rmonin/MacOS-Settings/blob/master/docs/defaults/com.apple.AdLib.md))

## What you can do

- Turn off Personalized Ads in System Settings \> Privacy & Security \> Apple Advertising. The option appears only after Apple News or Stocks has asked for permission. **Risk:** You may see the same number of ads, but they may be less relevant. Apple does not say that this stops the process. ([documented](https://support.apple.com/en-us/guide/mac-help/mchl211c911f/mac))
- On managed Macs, set allowApplePersonalizedAdvertising to false in a Restrictions profile. **Risk:** Applies wherever the profile is installed. ([documented](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, `kTCCServiceUserTracking`.
- **Entitlements:** 43, among them private user data (3), protected system storage (1), credentials and keys (1), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.AdSheetPhone.push`, `com.apple.ap.adprivacyd.attribution`, `com.apple.ap.adprivacyd.idmanager`, `com.apple.ap.adprivacyd.opt-out`.
- **Network:** Its entitlements allow Apple push notifications and CloudKit. A published listing of the com.apple.AdLib preferences has a segment address at partiality.itunes.apple.com, probably used by this process, but no source confirms that.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.adprivacyd`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `adi-client`, `application-identifier`, `com.apple.MobileAsset.SearchAds.AppVector`, `com.apple.account.dca.fullaccess`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.itunesstored.private`, `com.apple.launchservices.clearadvertisingid`, `com.apple.managedconfiguration.profiled-access`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.applemediaservices`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.iad.news-client`, `com.apple.private.iad.opt-in-control`, `com.apple.privatefederatedlearning.allowed`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.script-restrictions`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.trial.client`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Caches/com.apple.ap.adprivacyd`: Cache folder. A Catalina user reported that macOS refused permission to delete it. ([source](https://www.mac-forums.com/threads/the-inaccessible-com-apple-ap-adprivacyd.363016/))
- `~/Library/Preferences/com.apple.AdLib.plist`: Apple ad preferences, including the personalized ads choice. An admin suspects that adprivacyd rewrites these values from memory. ([source](https://community.jamf.com/t5/jamf-pro/macos-quot-limit-ad-tracking-quot/td-p/217001))

## Management profile keys

- `allowApplePersonalizedAdvertising`: False limits Apple personalized advertising. Restrictions payload (com.apple.applicationaccess), macOS 12.0 and later, not allowed with User Enrollment. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.ap.adprivacyd` (agent): `/System/Library/LaunchAgents/com.apple.ap.adprivacyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS "Limit Ad Tracking"](https://community.jamf.com/t5/jamf-pro/macos-quot-limit-ad-tracking-quot/td-p/217001) (Jamf Community, 2018-10-26): Admins compare scripts and profiles for the ad setting and report that scripted values do not always stick.
2. [The Inaccessible 'com.apple.ap.adprivacyd'](https://www.mac-forums.com/threads/the-inaccessible-com-apple-ap-adprivacyd.363016/) (Mac-Forums, 2021-03-10): Shows the cache folder permission error. The only reply describing the process is a guess.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss adprivacyd

Seen it use too much CPU, or know what is missing here? [Open an issue about adprivacyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=adprivacyd%3A%20&process=adprivacyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22adprivacyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/adprivacyd.md)
