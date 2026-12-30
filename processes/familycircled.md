---
name: "familycircled"
summary: "Background agent for Apple's Family Sharing that tracks your family group, its members and its invitations."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/FamilyCircle.framework/Versions/A/Resources/familycircled"
kind: agent
launchd_labels: ["com.apple.familycircled"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# familycircled

Background agent for Apple's Family Sharing that tracks your family group, its members and its invitations.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/familycircled)

## Why it gets busy

- Its local Family Sharing data is missing or out of date, so it refreshes it from Apple. ([bytetally.app](https://bytetally.app/en/process/familycircled/), reported)
- Probably a push notification about a change in the family group. (inferred)

## What you can do

- If you no longer want Family Sharing, open System Settings \> Family, click your name, then Stop Using Family Sharing. No source confirms that this stops the process. **Risk:** Immediate loss of purchases and services shared by the family. If you are the organizer, the whole group is disbanded. Children and some teens cannot simply leave. ([support.apple.com](https://support.apple.com/102652), documented)

## Is familycircled a virus?

The genuine familycircled is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.familycircled"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FamilyCircle.framework/Versions/A/Resources/familycircled`.

## Can I disable familycircled?

- Probably Family settings, family invitations, and any app or service that asks it for family member data. (inferred)
- Probably age range requests through com.apple.family.ageRange.xpc. (inferred)

**Supported way to turn it off.** System Settings \> Family \> your name \> Stop Using Family Sharing. This leaves the family group. It is not a switch for the process.

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does familycircled do?

This per-user launchd agent sits inside Apple's private FamilyCircle framework and offers services for family data, notifications, settings, sharing and age ranges. Its entitlements cover Apple Account access, CloudKit, Screen Time settings and managed settings; Apple publishes no man page for it.

**Starts.** On demand.

**Connected with.** Family Sharing, System Settings \> Family.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 43, among them private user data (1), protected system storage (2), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** 13, for example `com.apple.aps.family`, `com.apple.aps.familycircled.cloudkit.familycircle.private`, `com.apple.aps.familycircled.cloudkit.familycircle.shared`.
- **Network:** It uses iCloud and Apple Push Notification service, with push services registered for private and shared FamilyCircle CloudKit data. One third-party page also lists setup.icloud.com for family account data.

<details><summary>All 43 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.familycircled`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Network and iCloud**

- `com.apple.developer.icloud-container-development-container-identifiers`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.sharingmanagement.audience`
- `com.apple.private.cloudkit.sharingmanagement.client`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.icloud-account-access`
- `com.apple.security.ts.cloudkit-client`

**Other**

- `application-identifier`
- `com.apple.account.dca.fullaccess`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.authkit.birthday`
- `com.apple.authkit.client.private`
- `com.apple.authkit.familyDeviceList`
- `com.apple.cdp.statemachine`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.family.ageRange`
- `com.apple.pds.clientid`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.family.sharing-coordinator`
- `com.apple.private.familycircle`
- `com.apple.private.familycircle.settings`
- `com.apple.private.familycircle.sharing`
- `com.apple.private.followup`
- `com.apple.private.iaaccounts`
- `com.apple.private.managed-settings.apply`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screentime-setup`
- `com.apple.private.security.daemon-container`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.ts.daemon-container`

</details>

## launchd jobs

- `com.apple.familycircled` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.familycircled.plist`

## Security history

- [CVE-2024-40795](https://support.apple.com/120911), fixed in macOS Sonoma 14.6: An app may be able to read sensitive location information. Apple names the component Family Sharing, not this process.

## Discussion elsewhere

1. [com.apple.familycircled - inframac](https://inframac.run/services/com.apple.familycircled) (inframac.run): Launchd session details and one memory observation from a server on macOS 27.2.1.

## What is missing

How to tell normal work from a problem, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about familycircled](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=familycircled%3A%20&process=familycircled) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22familycircled%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
