---
name: "ScreenTimeSettingsDeviceActivityMonitorExtension"
summary: "Probably the helper macOS starts when a Screen Time schedule begins or ends, or a usage limit is reached."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ScreenTimeSettingsFoundation.framework/Versions/A/PlugIns/ScreenTimeSettingsDeviceActivityMonitorExtension.appex/Contents/MacOS/ScreenTimeSettingsDeviceActivityMonitorExtension"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeSettingsDeviceActivityMonitorExtension

Probably the helper macOS starts when a Screen Time schedule begins or ends, or a usage limit is reached.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Screen Time in System Settings |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about ScreenTimeSettingsDeviceActivityMonitorExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeSettingsDeviceActivityMonitorExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeSettingsDeviceActivityMonitorExtension%3A%20&process=ScreenTimeSettingsDeviceActivityMonitorExtension) |

## What it does

This app extension in Apple's private ScreenTimeSettingsFoundation framework links the DeviceActivity framework and has private entitlements for applying managed settings, usage tracking and notifications. That suggests it applies Screen Time restrictions and may post alerts, but no Apple page found describes it by name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeSettingsFoundation.ScreenTimeSettingsDeviceActivityMonitorExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenTimeSettingsFoundation.framework/Versions/A/PlugIns/ScreenTimeSettingsDeviceActivityMonitorExtension.appex/Contents/MacOS/ScreenTimeSettingsDeviceActivityMonitorExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Schedules and usage limits might not take effect or lift on time. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity turns off Screen Time, including usage tracking, downtime and app limits. For a child in Family Sharing, choose the child, then open Manage Screen Time.

## Why it gets busy

- Probably when a schedule starts or ends, or app or website use reaches a limit. ([inferred](https://developer.apple.com/videos/play/wwdc2021/10123/))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.application-identifier`, `com.apple.private.managed-settings.apply`, `com.apple.private.screen-time-settings`, `com.apple.private.usage-tracking`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ScreenTimeSettingsDeviceActivityMonitorExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenTimeSettingsDeviceActivityMonitorExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeSettingsDeviceActivityMonitorExtension%3A%20&process=ScreenTimeSettingsDeviceActivityMonitorExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeSettingsDeviceActivityMonitorExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screentimesettingsdeviceactivitymonitorextension.md)
