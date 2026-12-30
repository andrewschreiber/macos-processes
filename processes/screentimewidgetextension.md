---
name: "ScreenTimeWidgetExtension"
summary: "Probably supplies the Screen Time widgets for app and device usage in Notification Center and on the desktop."
summary_basis: inferred
path: "/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetExtension.appex/Contents/MacOS/ScreenTimeWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeWidgetExtension

Probably supplies the Screen Time widgets for app and device usage in Notification Center and on the desktop.

macOS 13 to 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/screentimewidgetextension)

## What you can do

- In Notification Center, Control-click the Screen Time widget and choose Remove Widget. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** You lose the at-a-glance usage view; not confirmed to stop the process. ([support.apple.com](https://support.apple.com/108996), inferred)

## Is ScreenTimeWidgetExtension a virus?

The genuine ScreenTimeWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeWidgetApplication.ScreenTimeWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetExtension.appex/Contents/MacOS/ScreenTimeWidgetExtension`.

## Can I disable ScreenTimeWidgetExtension?

- Screen Time widgets would probably stop updating or go blank. (inferred)

**Supported way to turn it off.** To stop all usage tracking for yourself, not only the widget, turn off System Settings \> Screen Time \> App & Website Activity.

## What does ScreenTimeWidgetExtension do?

This extension inside Apple's Screen Time app in CoreServices links WidgetKit, SwiftUI and Charts, with entitlements for Screen Time data, usage tracking and Family Sharing information; no launchd job was found. Apple's guide says a widget can show your own usage or a child's, and clicking it opens the app usage view in Screen Time settings.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Screen Time widgets, Notification Center, Desktop widgets, Screen Time in System Settings, Family Sharing.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.34 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 27, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 27 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `adi-client`
- `com.apple.application-identifier`
- `com.apple.chrono.open-urls-direct`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.applemediaservices`
- `com.apple.private.biome.read-only`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screen-time.persistence`
- `com.apple.private.screentime-communication`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.usage-tracking`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `fairplay-client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ScreenTimeWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeWidgetExtension%3A%20&process=ScreenTimeWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
