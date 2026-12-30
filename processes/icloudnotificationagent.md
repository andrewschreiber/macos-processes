---
name: "iCloudNotificationAgent"
summary: "Probably handles iCloud account notices, such as storage and subscription messages. We found no public description from Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/iCloudNotification.framework/iCloudNotificationAgent"
kind: agent
launchd_labels: ["com.apple.iCloudNotificationAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# iCloudNotificationAgent

Probably handles iCloud account notices, such as storage and subscription messages. We found no public description from Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud, Apple Account |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about iCloudNotificationAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iCloudNotificationAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iCloudNotificationAgent%3A%20&process=iCloudNotificationAgent) |

## What it does

This launchd agent runs as the logged-in user, not root, and links Apple Account, iCloud quota and cloud subscription frameworks. Its entitlements cover full Apple Account access, follow-up items and writing the availability of cloud subscription features, which suggests but does not prove its purpose.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.iCloudNotificationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/iCloudNotification.framework/iCloudNotificationAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Some iCloud account, storage or subscription notices would probably be late or missing. (inferred)

## Why it gets busy

- Cause unknown. In December 2020 a user on macOS 11.0.1 reported high memory use, moderate CPU and a slowed Mac. ([reported](https://www.isitzen.com/work/2020/12/icloudnotificationagent))

## What it can reach

- **Entitlements:** 24, among them credentials and keys (1), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.ind.aps`, `com.apple.ind.xpc`.
- **Network:** Probably receives pushes through the Apple Push Notification service: it links ApplePushService, has a push connection entitlement and registers the Mach service com.apple.ind.aps. Its servers are not confirmed.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.system-keychain`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.spi`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.generativeexperiences.availabilityService`, `com.apple.generativeexperiences.availabilityService.secureWriteCloudSubscriptionFeaturesAvailability`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.modelcatalog.full-access`, `com.apple.private.followup`, `com.apple.private.ind.client`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.iCloudNotificationAgent` (agent): `/System/Library/LaunchAgents/com.apple.iCloudNotificationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ISITZEN — iCloudNotificationAgent](https://www.isitzen.com/work/2020/12/icloudnotificationagent) (isitzen.com, 2020-12-02): First-hand report of high memory use on an Intel MacBook Pro with Big Sur, with no fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss iCloudNotificationAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about iCloudNotificationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iCloudNotificationAgent%3A%20&process=iCloudNotificationAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iCloudNotificationAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/icloudnotificationagent.md)
