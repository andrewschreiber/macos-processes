---
name: "ScreenTimeSettingsAgent"
summary: "Probably manages Screen Time settings, including iCloud sync and requests for more time, website access or a blocked app."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ScreenTimeSettingsFoundation.framework/Versions/A/ScreenTimeSettingsAgent"
kind: agent
launchd_labels: ["com.apple.ScreenTimeSettingsAgent"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeSettingsAgent

Probably manages Screen Time settings, including iCloud sync and requests for more time, website access or a blocked app.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time in System Settings, Screen Time requests from family members, Family Sharing, Share across devices, Downtime and App Limits |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ScreenTimeSettingsAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeSettingsAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeSettingsAgent%3A%20&process=ScreenTimeSettingsAgent) |

## What it does

This per-user launchd agent sits inside Apple's private ScreenTimeSettingsFoundation framework and registers services named AskForMoreTime, AskToBrowse and AskToUnblockApplication; its entitlements also cover Family Sharing data, usage tracking and applying managed settings. It is separate from ScreenTimeAgent, which has its own reports of high CPU use.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeSettingsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenTimeSettingsFoundation.framework/Versions/A/ScreenTimeSettingsAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.63 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Screen Time requests would not be handled on this Mac. (inferred)
- Probably Screen Time settings would not sync with other devices or family members. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity (scroll down) turns off Screen Time, including usage reports, downtime and app limits. Apple does not say whether this process then stops running.

## Why it gets busy

- Probably when Screen Time settings change or sync through iCloud, based on its entitlements. (inferred)
- Probably when a family member sends or answers a Screen Time request, based on its launchd service names. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 44, among them private user data (2), protected system storage (2), credentials and keys (1), Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.ScreenTimeSettingsAgent.private`, `com.apple.ScreenTimeSettingsAgent.public`, `com.apple.aps.ScreenTimeSettingsAgent`.
- **Network:** Probably connects to iCloud (CloudKit) to sync settings and to Apple's push notification service for updates, inferred from its entitlements and com.apple.aps launchd service.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.networkd.modify_settings`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.sharingmanagement.client`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.security.network.client`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `adi-client`, `com.apple.FamilyControls.private-client`, `com.apple.account.dca.fullaccess`, `com.apple.application-identifier`, `com.apple.asktod`, `com.apple.chronoservices`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.appstorecomponents`, `com.apple.private.appstored`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.ctcategoriesservice.setversion`, `com.apple.private.familycircle`, `com.apple.private.managed-settings.apply`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.settings-search-reindex`, `com.apple.private.usage-tracking`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.system-groups`, `com.apple.symptom_analytics.query`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.ScreenTimeSettingsAgent` (agent): `/System/Library/LaunchAgents/com.apple.ScreenTimeSettingsAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss ScreenTimeSettingsAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenTimeSettingsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeSettingsAgent%3A%20&process=ScreenTimeSettingsAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeSettingsAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screentimesettingsagent.md)
