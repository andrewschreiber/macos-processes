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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Clock app, City and World Clock widgets, Desktop widgets, Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WorldClockWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WorldClockWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WorldClockWidget%3A%20&process=WorldClockWidget) |

## What it does

This sandboxed widget extension inside Clock.app uses WidgetKit and SwiftUI and has no launchd job of its own. A private entitlement refers to mobiletimerd, the background service Clock uses for timers.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.clock.WorldClockWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Clock.app/Contents/PlugIns/WorldClockWidget.appex/Contents/MacOS/WorldClockWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.73 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- World clock widgets would probably stop updating or appear blank. (inferred)

**Supported way to turn it off.** System Settings \> Desktop & Dock \> Widgets \> Show Widgets turns all widgets, not only Clock, on or off for the desktop and Stage Manager. Notification Center widgets are removed one by one.

## What you can do

- If a clock widget shows the wrong city, Control-click it, choose Edit "Clock", click the city name, then choose another. **Risk:** Changes only that widget's city. ([documented](https://support.apple.com/guide/clock-mac/apdw7dec11e7/mac))
- To remove a clock widget from Notification Center, Control-click it and choose Remove Widget. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** The widget is gone until you add it again. ([documented](https://support.apple.com/108996))

## What it can reach

- **Entitlements:** 6, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its sandbox entitlements allow outgoing connections, but no source found says to what or why.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.chrono.open-urls-direct`, `com.apple.private.mobiletimerd`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Clock User Guide for Mac: World Clock](https://support.apple.com/guide/clock-mac/apdw7dec11e7/mac) (support.apple.com): Apple's steps for adding, changing, and reordering cities in a World Clock widget.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss WorldClockWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about WorldClockWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WorldClockWidget%3A%20&process=WorldClockWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WorldClockWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/worldclockwidget.md)
