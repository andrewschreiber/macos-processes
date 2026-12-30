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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Bluetooth settings |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about BluetoothSettingsAppIntentsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothSettingsAppIntentsWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothSettingsAppIntentsWidgetExtension%3A%20&process=BluetoothSettingsAppIntentsWidgetExtension) |

## What it does

This sandboxed Apple extension in the system ExtensionKit folder links WidgetKit, SwiftUI, AppIntents and CoreBluetooth, and its entitlements give it access to Apple's internal Bluetooth services. No public page describing it was found, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BluetoothSettingsApp.BluetoothSettingsAppIntentsWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/BluetoothSettingsAppIntentsWidgetExtension.appex/Contents/MacOS/BluetoothSettingsAppIntentsWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.bluetooth.internal`, `com.apple.bluetooth.system`, `com.apple.bluetooth.xpc`, `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss BluetoothSettingsAppIntentsWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about BluetoothSettingsAppIntentsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothSettingsAppIntentsWidgetExtension%3A%20&process=BluetoothSettingsAppIntentsWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothSettingsAppIntentsWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetoothsettingsappintentswidgetextension.md)
