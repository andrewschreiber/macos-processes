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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/fudhelperagent)

## Is fudHelperAgent a virus?

The genuine fudHelperAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.fudHelperAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/Support/fudHelperAgent`.

## Can I disable fudHelperAgent?

- Accessory firmware update notifications would probably not appear; whether updates would still install is not known. (inferred)

## What does fudHelperAgent do?

It is a launchd agent inside Apple's private MobileAccessoryUpdater framework and runs as the logged-in user. It links UserNotifications and has a private Notification Center entitlement, which suggests that it posts system notifications. Another private entitlement gives it client access to MobileAccessoryUpdater. No Apple page or man page that describes it was found.

**Starts.** On demand.

**Connected with.** Accessory firmware updates.

**History.** Its launchd job is in a list of launchctl services generated on macOS 10.15 Catalina (gist.github.com/dmattera/883a4457b67534df795cdd0fa1651a26); its first appearance is not known.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.MobileAccessoryUpdater.defaultClient.access`
- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.MobileAccessoryUpdater.fudHelperAgent` (agent): `/System/Library/LaunchAgents/com.apple.MobileAccessoryUpdater.fudHelperAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about fudHelperAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fudHelperAgent%3A%20&process=fudHelperAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fudHelperAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
