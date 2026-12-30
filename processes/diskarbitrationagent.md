---
name: "DiskArbitrationAgent"
summary: "Shows on-screen disk alerts, such as \"Disk Not Ejected Properly\" and the message that an attached disk is not readable."
summary_basis: documented
path: "/System/Library/Frameworks/DiskArbitration.framework/Versions/A/Support/DiskArbitrationAgent"
kind: agent
launchd_labels: ["com.apple.DiskArbitrationAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DiskArbitrationAgent

Shows on-screen disk alerts, such as "Disk Not Ejected Properly" and the message that an attached disk is not readable.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | "Disk Not Ejected Properly" notification, "The disk you attached was not readable by this computer" alert, "macOS can't repair the disk" alert, External drives, USB sticks and memory cards, Disk Utility |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about DiskArbitrationAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DiskArbitrationAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DiskArbitrationAgent%3A%20&process=DiskArbitrationAgent) |

## What it does

The system daemon diskarbitrationd detects the disk event and messages this agent in the logged-in user's session, so the cause usually lies with the disk, its connection or its file system. Apple's published source also has an alert for a disk that macOS can't repair, and the not readable alert has Eject, Ignore and, if the media is writable, an Initialize button that opens Disk Utility.

**History.** An April 2015 blog post already names this agent as the source of the disk removal warning in OS X Yosemite.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DiskArbitrationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/DiskArbitration.framework/Versions/A/Support/DiskArbitrationAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The alerts for improperly removed, unreadable and unrepairable disks would probably not appear. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/DiskArbitration/main/DiskArbitrationAgent/DiskArbitrationAgent.m))
- The not readable alert's Eject and Initialize choices would probably be missing, so you would have to open Disk Utility yourself. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/DiskArbitration/main/DiskArbitrationAgent/DADialog.m))

## Why it gets busy

**Normal or not?** In Apple's published source, the agent waits for messages and has no idle timer, so seeing it with no alert on screen is not a sign of a problem.

## What you can do

- If "Disk Not Ejected Properly" appears after sleep, look at the drive. Forum users report that a different cable, or turning off the setting that puts hard disks to sleep, stopped the alerts. **Risk:** Drives that do not sleep use more power. User reports, not a confirmed fix for every drive. (reported)
- To hide only the removal alert, one user sets DADisableEjectNotification to YES in /Library/Preferences/SystemConfiguration/com.apple.DiskArbitration.diskarbitrationd.plist as an administrator, then restarts the Mac. **Risk:** Hides the warning only. The author takes no responsibility for damage to cards or data, and says a macOS update may reset the setting. ([reported](https://note.com/takuma3_/n/ncd063b6cca66?hl=en))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.DiskArbitration.DiskArbitrationAgent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.DiskArbitration.diskarbitrationd.plist`: Preferences of diskarbitrationd, not of this agent. Users set DADisableEjectNotification here. ([source](https://note.com/takuma3_/n/ncd063b6cca66?hl=en))

## launchd jobs

- `com.apple.DiskArbitrationAgent` (agent): `/System/Library/LaunchAgents/com.apple.DiskArbitrationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DADialog.m, DiskArbitrationAgent source](https://raw.githubusercontent.com/apple-oss-distributions/DiskArbitration/main/DiskArbitrationAgent/DADialog.m) (Apple open source on GitHub): Apple's code for all three alerts, with their exact text, buttons and button actions.
2. [DADialog.c, diskarbitrationd source](https://raw.githubusercontent.com/apple-oss-distributions/DiskArbitration/main/diskarbitrationd/DADialog.c) (Apple open source on GitHub): How the daemon reaches the agent, and the three preferences that suppress each alert.
3. [DiskArbitrationAgent.m, main program source](https://raw.githubusercontent.com/apple-oss-distributions/DiskArbitration/main/DiskArbitrationAgent/DiskArbitrationAgent.m) (Apple open source on GitHub): The agent's main program: its Mach service listener and three accepted actions.
4. [Console user for diskarbitrationd, agent dialogs without XPC/CFUserNotification](https://github.com/nextbsd/nextbsd-userland/issues/199) (GitHub, nextbsd-userland, 2026-09-21): Developers porting Disk Arbitration map which daemon code triggers each alert.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss DiskArbitrationAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about DiskArbitrationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DiskArbitrationAgent%3A%20&process=DiskArbitrationAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DiskArbitrationAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskarbitrationagent.md)
