---
name: "ExpansionSlotNotification"
summary: "Probably posts notifications about PCIe expansion cards, such as a card in a poor slot."
summary_basis: inferred
path: "/System/Library/CoreServices/ExpansionSlotNotification"
kind: agent
launchd_labels: ["com.apple.ExpansionSlotNotification"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: bare-metal-only
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ExpansionSlotNotification

Probably posts notifications about PCIe expansion cards, such as a card in a poor slot.

macOS 13 to 27 · Macs only, not VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/expansionslotnotification)

## What you can do

- If a 2019 Mac Pro shows a PCIe card misconfigured notification, click Learn More, then Expansion Slot Utility, and review the recommended layout. **Risk:** Viewing changes nothing. Saved pool allocation changes need a restart; moving a card means shutting down and opening the Mac. ([support.apple.com](https://support.apple.com/101640), documented)

## Is ExpansionSlotNotification a virus?

The genuine ExpansionSlotNotification is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ExpansionSlotNotification"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ExpansionSlotNotification`.

## Can I disable ExpansionSlotNotification?

- PCIe card placement notifications would probably not appear. (inferred)

## What does ExpansionSlotNotification do?

This launchd agent starts at load, runs as the logged-in user, links Apple's UserNotifications and ExpansionSlotSupport frameworks, and has a Mach service that is a notification delegate. Apple documents a "PCIe card misconfigured" notification on the 2019 Mac Pro without naming the sender; this agent is the likely one, inferred from its frameworks and service name.

**Starts.** At login.

**Connected with.** Expansion Slot Utility, PCIe cards in Mac Pro, Notifications.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs only, not VMs: launchd loads it only on MacPro7,1 and Mac14,8

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.expansion-slot-support`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.notificationcenter-system`
- `com.apple.private.usernotifications.bundle-identifiers`

</details>

## launchd jobs

- `com.apple.ExpansionSlotNotification` (agent): `/System/Library/LaunchAgents/com.apple.ExpansionSlotNotification.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Install PCIe cards in your Mac Pro (2019)](https://support.apple.com/101640) (support.apple.com, 2024-06-04): Apple's steps for the misconfigured card notification and slot bandwidth, without naming this process.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ExpansionSlotNotification](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExpansionSlotNotification%3A%20&process=ExpansionSlotNotification) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExpansionSlotNotification%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
