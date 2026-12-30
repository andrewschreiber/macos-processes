---
name: "ScreenTimeWidgetIntentsExtension"
summary: "Probably supplies the choices, such as which family member to show, when you edit a Screen Time widget."
summary_basis: inferred
path: "/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetIntentsExtension.appex/Contents/MacOS/ScreenTimeWidgetIntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenTimeWidgetIntentsExtension

Probably supplies the choices, such as which family member to show, when you edit a Screen Time widget.

macOS 13 to 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/screentimewidgetintentsextension)

## Is ScreenTimeWidgetIntentsExtension a virus?

The genuine ScreenTimeWidgetIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeWidgetApplication.ScreenTimeWidgetIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Screen Time.app/Contents/PlugIns/ScreenTimeWidgetIntentsExtension.appex/Contents/MacOS/ScreenTimeWidgetIntentsExtension`.

## Can I disable ScreenTimeWidgetIntentsExtension?

- Probably the family member choice when editing a Screen Time widget. (inferred)

**Supported way to turn it off.** System Settings \> Screen Time \> App & Website Activity turns Screen Time on or off. Whether that also stops this extension is not confirmed.

## What does ScreenTimeWidgetIntentsExtension do?

This app extension inside Apple's Screen Time app in CoreServices, not a launchd job, links the Intents and FamilyCircle frameworks. Its entitlements cover Screen Time data, usage tracking and family information, and no Apple page found describes it by name.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Screen Time widgets, Screen Time settings, Family Sharing.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 16. They show what it may do, not what it does.

<details><summary>All 16 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screen-time.persistence`
- `com.apple.private.screentime-communication`
- `com.apple.private.usage-tracking`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Use Screen Time widgets in Notification Centre on Mac](https://support.apple.com/en-hk/guide/mac-help/mchl4caa1f5a/12.0/mac/12.0) (support.apple.com): Apple's guide to the widgets this extension probably serves, including size and family member choices.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ScreenTimeWidgetIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeWidgetIntentsExtension%3A%20&process=ScreenTimeWidgetIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeWidgetIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
