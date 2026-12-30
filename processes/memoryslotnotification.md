---
name: "MemorySlotNotification"
summary: "Shows the \"Memory Modules Misconfigured\" notification about memory in the wrong slots on the Mac Pro (2019) and systems identifying as one."
summary_basis: reported
path: "/System/Library/CoreServices/MemorySlotNotification"
kind: agent
launchd_labels: ["com.apple.MemorySlotNotification"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: bare-metal-only
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MemorySlotNotification

Shows the "Memory Modules Misconfigured" notification about memory in the wrong slots on the Mac Pro (2019) and systems identifying as one.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Memory Modules Misconfigured notification, Mac Pro (2019) memory slots, Memory information in About This Mac, macOS virtual machines that identify as MacPro7,1 |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs only, not VMs: launchd loads it only on MacPro7,1 |
| Discuss | [GitHub issues about MemorySlotNotification](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MemorySlotNotification%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MemorySlotNotification%3A%20&process=MemorySlotNotification) |

## What it does

This per-user launchd agent starts at login. Apple describes the notification without naming this process; the developers of RestrictEvents, a third-party kernel extension, tie it to this file, and its ExpansionSlotSupport framework and notification entitlements fit.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MemorySlotNotification"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/MemorySlotNotification`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New memory slot notifications do not appear. A VM project that blocks this process says delivered ones stay until cleared. ([reported](https://github.com/lucid-fabrics/osx-proxmox-next))

## Why it gets busy

**Normal or not?** On a real Mac Pro (2019), macOS recommends other slots for best performance. On a virtual machine that identifies as MacPro7,1, one VM project calls the warning cosmetic.

## What you can do

- On a Mac Pro (2019), move the modules to the slots macOS recommends. Apple says 6 or 12 modules give maximum performance. **Risk:** Hardware work. Apple says you cannot mix R-DIMMs and LR-DIMMs, and LR-DIMMs of mixed capacities prevent startup. ([documented](https://support.apple.com/en-al/101639))
- In a VMware VM that identifies as MacPro7,1, check that the configuration also sets that model's board-id. One user reported that adding it stopped the message. **Risk:** One user's result on ESX 9.1 with a Sequoia guest. Changing a VM's identity can affect services tied to it. ([reported](https://github.com/DrDonk/OC4VM/discussions/99))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.memory-slot-support`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`, `com.apple.private.usernotifications.bundle-identifiers`

</details>

## launchd jobs

- `com.apple.MemorySlotNotification` (agent): `/System/Library/LaunchAgents/com.apple.MemorySlotNotification.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Install and replace memory in your Mac Pro (2019)](https://support.apple.com/en-al/101639) (support.apple.com): Apple's slot layouts, supported module types, and memory status check.
2. [RestrictEvents](https://github.com/acidanthera/RestrictEvents) (github.com): Gives this file's full path and the preference domain holding the memory badge count.
3. [osx-proxmox-next](https://github.com/lucid-fabrics/osx-proxmox-next) (github.com): The FAQ explains why Proxmox VMs identifying as MacPro7,1 show the warning.
4. [Memory Modules Misconfigured](https://github.com/DrDonk/OC4VM/discussions/99) (github.com, 2026-07-14): A VMware user on Sequoia reports which configuration line stopped the message.
5. [I Spent 150 Commits Fixing These 5 macOS-on-Proxmox Bugs](https://dev.to/lucidfabrics/5-macos-on-proxmox-bugs-that-no-guide-warns-you-about-56b6) (dev.to, 2026-07-31): Explains the warning at every VM boot and why a commonly suggested boot argument does nothing.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss MemorySlotNotification

Seen it use too much CPU, or know what is missing here? [Open an issue about MemorySlotNotification](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MemorySlotNotification%3A%20&process=MemorySlotNotification) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MemorySlotNotification%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/memoryslotnotification.md)
