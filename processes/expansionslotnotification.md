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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Expansion Slot Utility, PCIe cards in Mac Pro, Notifications |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs only, not VMs: launchd loads it only on MacPro7,1 and Mac14,8 |
| Discuss | [GitHub issues about ExpansionSlotNotification](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExpansionSlotNotification%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExpansionSlotNotification%3A%20&process=ExpansionSlotNotification) |

## What it does

This launchd agent starts at load, runs as the logged-in user, links Apple's UserNotifications and ExpansionSlotSupport frameworks, and has a Mach service that is a notification delegate. Apple documents a "PCIe card misconfigured" notification on the 2019 Mac Pro without naming the sender; this agent is the likely one, inferred from its frameworks and service name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ExpansionSlotNotification"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ExpansionSlotNotification`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- PCIe card placement notifications would probably not appear. (inferred)

## What you can do

- If a 2019 Mac Pro shows a PCIe card misconfigured notification, click Learn More, then Expansion Slot Utility, and review the recommended layout. **Risk:** Viewing changes nothing. Saved pool allocation changes need a restart; moving a card means shutting down and opening the Mac. ([documented](https://support.apple.com/101640))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.expansion-slot-support`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`, `com.apple.private.usernotifications.bundle-identifiers`

</details>

## launchd jobs

- `com.apple.ExpansionSlotNotification` (agent): `/System/Library/LaunchAgents/com.apple.ExpansionSlotNotification.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Install PCIe cards in your Mac Pro (2019)](https://support.apple.com/101640) (support.apple.com, 2024-06-04): Apple's steps for the misconfigured card notification and slot bandwidth, without naming this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss ExpansionSlotNotification

Seen it use too much CPU, or know what is missing here? [Open an issue about ExpansionSlotNotification](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ExpansionSlotNotification%3A%20&process=ExpansionSlotNotification) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ExpansionSlotNotification%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/expansionslotnotification.md)
