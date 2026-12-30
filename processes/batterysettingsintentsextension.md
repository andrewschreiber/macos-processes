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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings \> Battery, Low Power Mode and Energy Mode (inferred), Battery actions in Shortcuts (inferred) |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about BatterySettingsIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatterySettingsIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatterySettingsIntentsExtension%3A%20&process=BatterySettingsIntentsExtension) |

## What it does

This sandboxed Apple app extension in the system ExtensionKit folder links AppIntents (Apple's framework for offering app actions to the system), WidgetKit, LowPowerMode and PowerUI, with entitlements for battery data and updating the power mode preference. No Apple page found describes it, so its exact list of actions is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.batteryui.BatterySettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/BatterySettingsIntentsExtension.appex/Contents/MacOS/BatterySettingsIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Battery actions or controls outside System Settings, such as a power mode switch, would probably stop responding. (inferred)

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.batterydata`, `com.apple.private.iokit.updatemodepreference`

**Other:** `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss BatterySettingsIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about BatterySettingsIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BatterySettingsIntentsExtension%3A%20&process=BatterySettingsIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BatterySettingsIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/batterysettingsintentsextension.md)
