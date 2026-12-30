---
name: "ScreenTimeAgent"
summary: "Supports Apple's Screen Time, which tracks app and website use and applies downtime and app limits."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ScreenTimeCore.framework/Versions/A/ScreenTimeAgent"
kind: agent
launchd_labels: ["com.apple.ScreenTimeAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeAgent

Supports Apple's Screen Time, which tracks app and website use and applies downtime and app limits.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screen Time in System Settings, App Limits and Downtime, Communication Limits, Requests for more screen time from family members, Share across devices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ScreenTimeAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeAgent%3A%20&process=ScreenTimeAgent) |

## What it does

This launchd agent runs as the logged-in user. Its Mach services cover downtime, communication, requests for more time and stored data, and its entitlements include usage tracking, Family Sharing data, managed settings and CloudKit.

**History.** The man page is dated December 21, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenTimeCore.framework/Versions/A/ScreenTimeAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Screen Time reports, downtime and app limits. (inferred)
- Probably a child's requests to a parent for more screen time, as the agent hosts the ask-for-time service. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity (for a child, under Manage Screen Time)

## Why it gets busy

- Users on Apple Community report long periods of high CPU use, one on an idle Mac, with no confirmed cause found. ([reported](https://web.archive.org/web/20261118095856/https://discussions.apple.com/thread/252785022), not rechecked)
- Probably syncing Screen Time data when Share across devices is on, given its CloudKit and push notification entitlements. (inferred)

## What you can do

- If you do not use Screen Time, open System Settings \> Screen Time, click Manage Screen Time, and turn off App & Website Activity. This may reduce the agent's work, but we found no confirmation that it cures high CPU use. **Risk:** Usage tracking, downtime and app limits stop. ([inferred](https://support.apple.com/guide/mac-help/mchl7a0a2743/mac))
- To test whether sync is involved, turn off Share across devices in System Settings \> Screen Time. **Risk:** Reports no longer include your other devices. ([inferred](https://support.apple.com/guide/mac-help/mchlca5139d2/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 73, among them private user data (3), protected system storage (3), credentials and keys (3), kernel and hardware (1), Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** 22, for example `com.apple.ScreenTimeAgent`, `com.apple.ScreenTimeAgent.Contacts`, `com.apple.ScreenTimeAgent.accessrequestor`.
- **Network:** Probably iCloud (CloudKit), Apple push notifications and Apple's device messaging service (IDS), to sync Screen Time data and family requests, inferred from its entitlements and frameworks.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.critical`, `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.session`, `com.apple.security.network.client`

**Other:** `adi-client`, `com.apple.FamilyControls.private-client`, `com.apple.TapToRadarKit.service-access`, `com.apple.application-identifier`, `com.apple.apsd.ios-device-push-token`, `com.apple.asktod`, `com.apple.asktod.receiveUnsupportedIDSEndpoints`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.authkit.deviceList`, `com.apple.chronoservices`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.dmd-access`, `com.apple.dmd.operation.create-configuration-organization`, `com.apple.dmd.operation.deactivate-configuration-organization`, `com.apple.dmd.operation.enqueue-commands`, `com.apple.dmd.operation.fetch-declaration-capabilities`, `com.apple.dmd.operation.fetch-device-properties`, `com.apple.dmd.operation.set-declarations`, `com.apple.duet.activityscheduler.allow`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.dmd.policy`, `com.apple.private.familycircle`, `com.apple.private.followup`, `com.apple.private.iaaccounts`, `com.apple.private.managed-settings.apply`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.people`, `com.apple.private.screen-time-settings`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usage-tracking`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `fairplay-client`

</details>

## Files

- `/private/var/folders/<xx>/<id>/0/com.apple.ScreenTimeAgent/Store/RMAdminStore-Local.sqlite`: Local Screen Time database, seen among the agent's open files. A forensic tool documents settings, downtime schedules, and notification and pickup counts in it, but gives a different folder. ([source](https://gist.github.com/0xdevalias/38cfc92278f85ae89a46f0c156208fd5))
- `/private/var/folders/<xx>/<id>/0/com.apple.ScreenTimeAgent/Store/RMAdminStore-Cloud.sqlite`: Second database in the same folder. The forensic tool documents family users, devices, installed apps, limits and requests for more time in it. ([source](https://gist.github.com/0xdevalias/38cfc92278f85ae89a46f0c156208fd5))
- `~/Library/Containers/com.apple.ScreenTimeAgent/Data/Library/Preferences/com.apple.ScreenTimeAgent.plist`: Preferences. Reported to hold the usage start date, last check-in and last time zone. ([source](https://docs-macfor-io.pages.dev/plugins/system-screentime/))
- `~/Library/Containers/com.apple.ScreenTimeAgent/Data/Library/Caches/com.apple.ScreenTimeAgent/Cache.db`: Cache database, seen among the agent's open files. ([source](https://gist.github.com/0xdevalias/38cfc92278f85ae89a46f0c156208fd5))

## launchd jobs

- `com.apple.ScreenTimeAgent` (agent): `/System/Library/LaunchAgents/com.apple.ScreenTimeAgent.plist`

## Security history

- [CVE-2025-46277](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access a user's Safari history. Apple names the component Screen Time, not this process.
- [CVE-2025-43538](https://support.apple.com/en-us/125886), fixed in macOS Tahoe 26.2: An app may be able to access sensitive user data. Apple names the component Screen Time, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Some notes on accessing / exporting Apple's Screen Time data](https://gist.github.com/0xdevalias/38cfc92278f85ae89a46f0c156208fd5) (GitHub Gist): Lists the agent's open files and notes where Screen Time data is stored.
2. [Screen Time plugin](https://docs-macfor-io.pages.dev/plugins/system-screentime/) (macfor documentation): Explains for forensic work what each Screen Time database records.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss ScreenTimeAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenTimeAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeAgent%3A%20&process=ScreenTimeAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screentimeagent.md)
