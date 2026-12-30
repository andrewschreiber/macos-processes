---
name: "WorldClockWidget"
summary: "Probably draws the Clock app's world clock widgets on the desktop or in Notification Center."
summary_basis: inferred
path: "/System/Applications/Clock.app/Contents/PlugIns/WorldClockWidget.appex/Contents/MacOS/WorldClockWidget"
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

# WorldClockWidget

Probably draws the Clock app's world clock widgets on the desktop or in Notification Center.

macOS 13 to 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/worldclockwidget)

## What you can do

- If a clock widget shows the wrong city, Control-click it, choose Edit "Clock", click the city name, then choose another. **Risk:** Changes only that widget's city. ([support.apple.com](https://support.apple.com/guide/clock-mac/apdw7dec11e7/mac), documented)
- To remove a clock widget from Notification Center, Control-click it and choose Remove Widget. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** The widget is gone until you add it again. ([support.apple.com](https://support.apple.com/108996), documented)

## Is WorldClockWidget a virus?

The genuine WorldClockWidget is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.clock.WorldClockWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Clock.app/Contents/PlugIns/WorldClockWidget.appex/Contents/MacOS/WorldClockWidget`.

## Can I disable WorldClockWidget?

- World clock widgets would probably stop updating or appear blank. (inferred)

**Supported way to turn it off.** System Settings \> Desktop & Dock \> Widgets \> Show Widgets turns all widgets, not only Clock, on or off for the desktop and Stage Manager. Notification Center widgets are removed one by one.

## What does WorldClockWidget do?

This sandboxed widget extension inside Clock.app uses WidgetKit and SwiftUI and has no launchd job of its own. A private entitlement refers to mobiletimerd, the background service Clock uses for timers.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Clock app, City and World Clock widgets, Desktop widgets, Notification Center.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.73 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its sandbox entitlements allow outgoing connections, but no source found says to what or why.

<details><summary>All 6 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.chrono.open-urls-direct`
- `com.apple.private.mobiletimerd`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Clock User Guide for Mac: World Clock](https://support.apple.com/guide/clock-mac/apdw7dec11e7/mac) (support.apple.com): Apple's steps for adding, changing, and reordering cities in a World Clock widget.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about WorldClockWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WorldClockWidget%3A%20&process=WorldClockWidget) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WorldClockWidget%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
