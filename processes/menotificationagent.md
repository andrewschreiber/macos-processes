---
name: "MENotificationAgent"
summary: "Probably shows notifications about media extensions, which let apps read video formats macOS lacks native support for, and helps manage them."
summary_basis: inferred
path: "/System/Library/Frameworks/MediaExtension.framework/Versions/A/Helpers/MENotificationAgent"
kind: agent
launchd_labels: ["com.apple.MENotificationService"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MENotificationAgent

Probably shows notifications about media extensions, which let apps read video formats macOS lacks native support for, and helps manage them.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/menotificationagent)

## Is MENotificationAgent a virus?

The genuine MENotificationAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MENotificationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/MediaExtension.framework/Versions/A/Helpers/MENotificationAgent`.

## What does MENotificationAgent do?

This launchd agent for the logged-in user sits in Apple's MediaExtension framework, which developers use to build format readers, video decoders and RAW processors, and has private entitlements for managing ExtensionKit extensions and working with user notifications; no Apple page describing it was found. Users turn media extensions on in System Settings \> General \> Login Items & Extensions, but it is not known whether that switch affects this process.

**Starts.** On demand.

**Connected with.** Media Extensions in System Settings, Third-party video format readers and decoders, RAW video processors.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.extensionkit.extension-management`
- `com.apple.private.usernotifications.bundle-identifiers`

</details>

## launchd jobs

- `com.apple.MENotificationService` (agent): `/System/Library/LaunchAgents/com.apple.MENotificationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about MENotificationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MENotificationAgent%3A%20&process=MENotificationAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MENotificationAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
