---
name: "iCloudUserNotificationsd"
summary: "Probably shows system notifications about the user's iCloud account; Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AOSAccounts.framework/Versions/A/Resources/iCloudUserNotificationsd.app/Contents/MacOS/iCloudUserNotificationsd"
kind: agent
launchd_labels: ["com.apple.iCloudUserNotificationsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# iCloudUserNotificationsd

Probably shows system notifications about the user's iCloud account; Apple does not describe it publicly.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/icloudusernotificationsd)

## Is iCloudUserNotificationsd a virus?

The genuine iCloudUserNotificationsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.iCloudUserNotificationsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AOSAccounts.framework/Versions/A/Resources/iCloudUserNotificationsd.app/Contents/MacOS/iCloudUserNotificationsd`.

## Can I disable iCloudUserNotificationsd?

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does iCloudUserNotificationsd do?

This launchd agent from Apple's private AOSAccounts framework runs as the logged-in user and takes requests from other processes through the Mach service com.apple.icloudusernotification.agent. Its only entitlement, com.apple.private.notificationcenter-system, suggests that it posts notifications as part of the system, but no source found says which ones it handles.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.icloudusernotification.agent`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.iCloudUserNotificationsd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.iCloudUserNotifications.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about iCloudUserNotificationsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iCloudUserNotificationsd%3A%20&process=iCloudUserNotificationsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iCloudUserNotificationsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
