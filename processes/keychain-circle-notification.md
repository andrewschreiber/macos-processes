---
name: "Keychain Circle Notification"
summary: "Shows iCloud Keychain alerts, such as when another device asks for approval or this Mac's keychain sync needs repair."
summary_basis: documented
path: "/System/Library/CoreServices/Keychain Circle Notification.app/Contents/MacOS/Keychain Circle Notification"
kind: agent
launchd_labels: ["com.apple.security.keychain-circle-notification"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Keychain Circle Notification

Shows iCloud Keychain alerts, such as when another device asks for approval or this Mac's keychain sync needs repair.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/keychain-circle-notification)

## Why it gets busy

- The group of trusted devices changes, or the keychain sync public key becomes available or unavailable. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/com.apple.security.keychain-circle-notification.plist), documented)
- A timer check runs when a reminder about a pending approval is due, by default after one day. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/KNAppDelegate.m), documented)

**Normal or not?** Apple's published launchd job starts it on keychain sync events in a graphical login session, but is disabled when the Secure Object Sync feature flag is off.

## Is Keychain Circle Notification a virus?

The genuine Keychain Circle Notification is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.security.Keychain-Circle-Notification"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Keychain Circle Notification.app/Contents/MacOS/Keychain Circle Notification`.

## Can I disable Keychain Circle Notification?

- Alerts about devices asking to join iCloud Keychain, and pending approval reminders, would probably not appear on this Mac. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/KNAppDelegate.m), inferred)
- It would probably not start iCloud Keychain repair prompts after this Mac loses its trusted status. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/KNAppDelegate.m), inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Passwords \> Sync this Mac. This turns off iCloud Keychain on this Mac, not only the alerts.

## What does Keychain Circle Notification do?

Apple's published source, which may differ from the version in macOS 27.3, shows that it watches the "circle", the group of devices trusted to sync a keychain. Approval requests have Approve and Decline buttons, and on accounts that use the newer iCloud data protection, repair prompts go to Apple's CoreCDP follow-up system instead.

**Starts.** On demand.

**Connected with.** iCloud Keychain, Passwords sync in iCloud settings, Approval of a new device for iCloud Keychain, Apple Account settings.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them credentials and keys (2). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`
- `keychain-cloud-circle`

**Other**

- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.cdp.utility`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.notificationcenter-system`

</details>

## Files

- `~/Library/Preferences/com.apple.security.KCN.plist`: Saved circle status, application date, and reminder and notification times. Path comes from Apple's published source. ([source](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/KNPersistentState.m))

## Management profile keys

- `allowCloudKeychainSync`: In the Restrictions payload (com.apple.applicationaccess), false disables iCloud Keychain synchronization. Available since macOS 10.12, default true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.security.keychain-circle-notification` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.security.keychain-circle-notification.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [KNAppDelegate.m, main source file of Keychain Circle Notification](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/KNAppDelegate.m) (Apple Open Source on GitHub): Exact conditions for each alert, reminder and repair prompt.
2. [Launch agent of Keychain Circle Notification](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/OSX/Keychain%20Circle%20Notification/com.apple.security.keychain-circle-notification.plist) (Apple Open Source on GitHub): System events that make launchd start the process.

## What is missing

Fixes specific to this process, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about Keychain Circle Notification](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Keychain%20Circle%20Notification%3A%20&process=Keychain%20Circle%20Notification) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Keychain%20Circle%20Notification%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
