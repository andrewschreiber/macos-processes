---
name: "BatterySettingsIntentsExtension"
summary: "Probably provides Battery settings actions and controls, including power mode changes, to other parts of macOS, such as Shortcuts."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/BatterySettingsIntentsExtension.appex/Contents/MacOS/BatterySettingsIntentsExtension"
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

# BatterySettingsIntentsExtension

Probably provides Battery settings actions and controls, including power mode changes, to other parts of macOS, such as Shortcuts.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/batterysettingsintentsextension)

## Is BatterySettingsIntentsExtension a virus?

The genuine BatterySettingsIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.batteryui.BatterySettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/BatterySettingsIntentsExtension.appex/Contents/MacOS/BatterySettingsIntentsExtension`.

## Can I disable BatterySettingsIntentsExtension?

- Battery actions or controls outside System Settings, such as a power mode switch, would probably stop responding. (inferred)

## What does BatterySettingsIntentsExtension do?

This sandboxed Apple app extension in the system ExtensionKit folder links AppIntents (Apple's framework for offering app actions to the system), WidgetKit, LowPowerMode and PowerUI, with entitlements for battery data and updating the power mode preference. No Apple page found describes it, so its exact list of actions is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** System Settings \> Battery, Low Power Mode and Energy Mode (inferred), Battery actions in Shortcuts (inferred).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.batterydata`
- `com.apple.private.iokit.updatemodepreference`

**Other**

- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about BatterySettingsIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatterySettingsIntentsExtension%3A%20&process=BatterySettingsIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatterySettingsIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
