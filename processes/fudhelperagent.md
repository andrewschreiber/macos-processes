---
name: "fudHelperAgent"
summary: "Probably notifies the logged-in user about Apple accessory firmware updates for the MobileAccessoryUpdater system."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/Support/fudHelperAgent"
kind: agent
launchd_labels: ["com.apple.MobileAccessoryUpdater.fudHelperAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fudHelperAgent

Probably notifies the logged-in user about Apple accessory firmware updates for the MobileAccessoryUpdater system.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Accessory firmware updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about fudHelperAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fudHelperAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fudHelperAgent%3A%20&process=fudHelperAgent) |

## What it does

It is a launchd agent inside Apple's private MobileAccessoryUpdater framework and runs as the logged-in user. It links UserNotifications and has a private Notification Center entitlement, which suggests that it posts system notifications. Another private entitlement gives it client access to MobileAccessoryUpdater. No Apple page or man page that describes it was found.

**History.** Its launchd job is in a list of launchctl services generated on macOS 10.15 Catalina (gist.github.com/dmattera/883a4457b67534df795cdd0fa1651a26); its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fudHelperAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/Support/fudHelperAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Accessory firmware update notifications would probably not appear; whether updates would still install is not known. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.MobileAccessoryUpdater.defaultClient.access`, `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.MobileAccessoryUpdater.fudHelperAgent` (agent): `/System/Library/LaunchAgents/com.apple.MobileAccessoryUpdater.fudHelperAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss fudHelperAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about fudHelperAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fudHelperAgent%3A%20&process=fudHelperAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fudHelperAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fudhelperagent.md)
