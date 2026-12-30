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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about iCloudUserNotificationsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iCloudUserNotificationsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iCloudUserNotificationsd%3A%20&process=iCloudUserNotificationsd) |

## What it does

This launchd agent from Apple's private AOSAccounts framework runs as the logged-in user and takes requests from other processes through the Mach service com.apple.icloudusernotification.agent. Its only entitlement, com.apple.private.notificationcenter-system, suggests that it posts notifications as part of the system, but no source found says which ones it handles.

## Is this the real one?

The genuine one is at this path, signed by Apple as `com.apple.iCloudUserNotificationsd`:

```sh
codesign -v -R='anchor apple' /System/Library/PrivateFrameworks/AOSAccounts.framework/Versions/A/Resources/iCloudUserNotificationsd.app/Contents/MacOS/iCloudUserNotificationsd && echo "signed by Apple"
```

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our idle test |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The image, a VM without a display, booted, stayed up and passed our checks (run programs, sudo, DNS, TLS). We did not test removing it alone.

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.icloudusernotification.agent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.iCloudUserNotificationsd` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.iCloudUserNotifications.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found none worth your time.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss iCloudUserNotificationsd

Seen it use too much CPU, or know what is missing here? [Open an issue about iCloudUserNotificationsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=iCloudUserNotificationsd%3A%20&process=iCloudUserNotificationsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22iCloudUserNotificationsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/icloudusernotificationsd.md)
