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

macOS 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/screentimesettingsdeviceactivitymonitorextension)

## Why it gets busy

- Probably when a schedule starts or ends, or app or website use reaches a limit. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2021/10123/), inferred)

## Is ScreenTimeSettingsDeviceActivityMonitorExtension a virus?

The genuine ScreenTimeSettingsDeviceActivityMonitorExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeSettingsFoundation.ScreenTimeSettingsDeviceActivityMonitorExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ScreenTimeSettingsFoundation.framework/Versions/A/PlugIns/ScreenTimeSettingsDeviceActivityMonitorExtension.appex/Contents/MacOS/ScreenTimeSettingsDeviceActivityMonitorExtension`.

## Can I disable ScreenTimeSettingsDeviceActivityMonitorExtension?

- Schedules and usage limits might not take effect or lift on time. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity turns off Screen Time, including usage tracking, downtime and app limits. For a child in Family Sharing, choose the child, then open Manage Screen Time.

## What does ScreenTimeSettingsDeviceActivityMonitorExtension do?

This app extension in Apple's private ScreenTimeSettingsFoundation framework links the DeviceActivity framework and has private entitlements for applying managed settings, usage tracking and notifications. That suggests it applies Screen Time restrictions and may post alerts, but no Apple page found describes it by name.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Screen Time in System Settings.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.managed-settings.apply`
- `com.apple.private.screen-time-settings`
- `com.apple.private.usage-tracking`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ScreenTimeSettingsDeviceActivityMonitorExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeSettingsDeviceActivityMonitorExtension%3A%20&process=ScreenTimeSettingsDeviceActivityMonitorExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeSettingsDeviceActivityMonitorExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
