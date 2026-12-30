---
name: "NotificationsSettingsIntents"
summary: "Probably provides the Notifications settings as App Intents, actions that Shortcuts, Siri and other system features can use."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/NotificationsSettingsIntents.appex/Contents/MacOS/NotificationsSettingsIntents"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NotificationsSettingsIntents

Probably provides the Notifications settings as App Intents, actions that Shortcuts, Siri and other system features can use.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/notificationssettingsintents)

## Is NotificationsSettingsIntents a virus?

The genuine NotificationsSettingsIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.notifications.NotificationsSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/NotificationsSettingsIntents.appex/Contents/MacOS/NotificationsSettingsIntents`.

## Can I disable NotificationsSettingsIntents?

- Reading or changing notification settings from outside System Settings would probably fail. (inferred)

## What does NotificationsSettingsIntents do?

This sandboxed extension in the system ExtensionKit folder links AppIntents, Settings and NotificationPreferences, and its private entitlement for Notification Center preferences suggests that it can read or change notification settings for another part of the system. It has no known launchd job, so the system probably starts it on demand.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Notifications in System Settings (inferred), Shortcuts and Siri (inferred).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Other**

- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.notificationcenter.preferences`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about NotificationsSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NotificationsSettingsIntents%3A%20&process=NotificationsSettingsIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NotificationsSettingsIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
