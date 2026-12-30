---
name: "BatteriesAvocadoWidgetExtension"
summary: "Probably supplies Apple's Batteries widget, which shows Mac and connected Bluetooth device battery levels on the desktop or in Notification Center."
summary_basis: inferred
path: "/System/Library/CoreServices/Batteries.app/Contents/PlugIns/BatteriesAvocadoWidgetExtension.appex/Contents/MacOS/BatteriesAvocadoWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BatteriesAvocadoWidgetExtension

Probably supplies Apple's Batteries widget, which shows Mac and connected Bluetooth device battery levels on the desktop or in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Batteries widget, Desktop widgets, Notification Center |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about BatteriesAvocadoWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatteriesAvocadoWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatteriesAvocadoWidgetExtension%3A%20&process=BatteriesAvocadoWidgetExtension) |

## What it does

This sandboxed extension inside Batteries.app in CoreServices links WidgetKit, SwiftUI and BatteryCenterUI, and its entitlements cover precise battery data and the user-assigned device name. No launchd job for it is known, and no public page naming it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Batteries.BatteriesAvocadoWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Batteries.app/Contents/PlugIns/BatteriesAvocadoWidgetExtension.appex/Contents/MacOS/BatteriesAvocadoWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The widget would probably stop updating or show no content. (inferred)

**Supported way to turn it off.** To remove the widget, Control-click it and choose Remove Widget, which Apple documents for widgets in general; whether this stops the process is not confirmed.

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections; what it connects to, if anything, is not known.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.batterydataprecise`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.security.app-sandbox`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Add a battery widget on Mac](https://support.apple.com/guide/beats/aside/devc39088582/web) (support.apple.com): Apple's steps to add, move and remove the widget, without naming this process.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss BatteriesAvocadoWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about BatteriesAvocadoWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatteriesAvocadoWidgetExtension%3A%20&process=BatteriesAvocadoWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatteriesAvocadoWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/batteriesavocadowidgetextension.md)
