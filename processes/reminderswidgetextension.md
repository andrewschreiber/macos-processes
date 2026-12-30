---
name: "RemindersWidgetExtension"
summary: "Probably supplies the content of Reminders widgets on the Mac desktop or in Notification Center."
summary_basis: inferred
path: "/System/Applications/Reminders.app/Contents/PlugIns/RemindersWidgetExtension.appex/Contents/MacOS/RemindersWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RemindersWidgetExtension

Probably supplies the content of Reminders widgets on the Mac desktop or in Notification Center.

macOS 13 to 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/reminderswidgetextension)

## Why it gets busy

- A widget reload, which Apple says uses system resources and has a daily budget for each active widget. ([developer.apple.com](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md), documented)
- Probably checking off an item in the widget. Apple says reloads caused by a button or switch do not count against the budget. ([developer.apple.com](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md), inferred)

**Normal or not?** Apple says widget extensions are not continually active, even with the widget on screen. A frequently viewed widget typically gets 40 to 70 budgeted refreshes a day, so short, occasional activity fits this general WidgetKit guidance.

## What you can do

- If the process stays busy, Control-click each Reminders widget in Notification Center and choose Remove Widget. On the desktop, Control-click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** You must add and set up the widget again later; that this calms the process is reasoning, not a confirmed fix. ([support.apple.com](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac), inferred)

## Is RemindersWidgetExtension a virus?

The genuine RemindersWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.reminders.WidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Reminders.app/Contents/PlugIns/RemindersWidgetExtension.appex/Contents/MacOS/RemindersWidgetExtension`.

## Can I disable RemindersWidgetExtension?

- Reminders widgets would probably stop updating, and checking off items may not work. (inferred)

**Supported way to turn it off.** To hide all desktop widgets, not only Reminders: System Settings \> Desktop & Dock \> Widgets, then deselect On Desktop next to Show Widgets. Apple does not say whether this stops the process.

## What does RemindersWidgetExtension do?

This sandboxed app extension inside Reminders.app links WidgetKit and SwiftUI, and has no launchd job of its own in the data for this entry. Its private entitlement com.apple.private.remindd suggests that it gets reminder data through remindd, the Reminders background service, while Apple says WidgetKit draws widgets in a separate process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Reminders app, Reminders widgets on the desktop, Reminders widgets in Notification Center.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.43 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 14, among them Network and iCloud (5). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, iCloud services and Apple push notifications; no source found says which servers it contacts itself.

<details><summary>All 14 entitlements</summary>

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.security.network.client`

**Other**

- `com.apple.application-identifier`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.remindd`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Use Reminders widgets on Mac](https://support.apple.com/guide/reminders/use-reminders-widgets-remn83e1a96e/mac) (support.apple.com): Apple's guide to the Reminders widgets and using several lists; it does not name the process.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about RemindersWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemindersWidgetExtension%3A%20&process=RemindersWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemindersWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
