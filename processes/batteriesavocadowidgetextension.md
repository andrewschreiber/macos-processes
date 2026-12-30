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

macOS 14, 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/batteriesavocadowidgetextension)

## Is BatteriesAvocadoWidgetExtension a virus?

The genuine BatteriesAvocadoWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Batteries.BatteriesAvocadoWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Batteries.app/Contents/PlugIns/BatteriesAvocadoWidgetExtension.appex/Contents/MacOS/BatteriesAvocadoWidgetExtension`.

## Can I disable BatteriesAvocadoWidgetExtension?

- The widget would probably stop updating or show no content. (inferred)

**Supported way to turn it off.** To remove the widget, Control-click it and choose Remove Widget, which Apple documents for widgets in general; whether this stops the process is not confirmed.

## What does BatteriesAvocadoWidgetExtension do?

This sandboxed extension inside Batteries.app in CoreServices links WidgetKit, SwiftUI and BatteryCenterUI, and its entitlements cover precise battery data and the user-assigned device name. No launchd job for it is known, and no public page naming it was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Batteries widget, Desktop widgets, Notification Center.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections; what it connects to, if anything, is not known.

<details><summary>All 6 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Add a battery widget on Mac](https://support.apple.com/guide/beats/aside/devc39088582/web) (support.apple.com): Apple's steps to add, move and remove the widget, without naming this process.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about BatteriesAvocadoWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatteriesAvocadoWidgetExtension%3A%20&process=BatteriesAvocadoWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatteriesAvocadoWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
