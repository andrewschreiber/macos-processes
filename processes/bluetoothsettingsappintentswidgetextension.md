---
name: "BluetoothSettingsAppIntentsWidgetExtension"
summary: "Probably supplies a Bluetooth control or widget, with its actions, to system surfaces such as Control Center."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/BluetoothSettingsAppIntentsWidgetExtension.appex/Contents/MacOS/BluetoothSettingsAppIntentsWidgetExtension"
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

# BluetoothSettingsAppIntentsWidgetExtension

Probably supplies a Bluetooth control or widget, with its actions, to system surfaces such as Control Center.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/bluetoothsettingsappintentswidgetextension)

## Is BluetoothSettingsAppIntentsWidgetExtension a virus?

The genuine BluetoothSettingsAppIntentsWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.BluetoothSettingsApp.BluetoothSettingsAppIntentsWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/BluetoothSettingsAppIntentsWidgetExtension.appex/Contents/MacOS/BluetoothSettingsAppIntentsWidgetExtension`.

## What does BluetoothSettingsAppIntentsWidgetExtension do?

This sandboxed Apple extension in the system ExtensionKit folder links WidgetKit, SwiftUI, AppIntents and CoreBluetooth, and its entitlements give it access to Apple's internal Bluetooth services. No public page describing it was found, so its exact job is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Bluetooth settings.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.

<details><summary>All 8 entitlements</summary>

**Other**

- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.bluetooth.xpc`
- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about BluetoothSettingsAppIntentsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothSettingsAppIntentsWidgetExtension%3A%20&process=BluetoothSettingsAppIntentsWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothSettingsAppIntentsWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
