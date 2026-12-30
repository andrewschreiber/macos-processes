---
name: "ShortcutsWidgetExtension"
summary: "Probably draws the Shortcuts widgets on the desktop and in Notification Center, and handles clicks that start a shortcut."
summary_basis: inferred
path: "/System/Applications/Shortcuts.app/Contents/PlugIns/ShortcutsWidgetExtension.appex/Contents/MacOS/ShortcutsWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ShortcutsWidgetExtension

Probably draws the Shortcuts widgets on the desktop and in Notification Center, and handles clicks that start a shortcut.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Shortcuts app, Shortcuts widgets on the desktop, Shortcuts widgets in Notification Center |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about ShortcutsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ShortcutsWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ShortcutsWidgetExtension%3A%20&process=ShortcutsWidgetExtension) |

## What it does

This extension inside Apple's Shortcuts app (signing identifier com.apple.shortcuts.ShortcutsWidget) links WidgetKit, SwiftUI, and private frameworks such as WorkflowKit and VoiceShortcutClient. Apple's guide says the small widget shows one chosen shortcut and larger ones the first shortcuts in a folder, but no source we found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.shortcuts.ShortcutsWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Shortcuts.app/Contents/PlugIns/ShortcutsWidgetExtension.appex/Contents/MacOS/ShortcutsWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.37 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shortcuts widgets would probably not update, and clicking a shortcut in them might not start it. (inferred)

**Supported way to turn it off.** To remove a Shortcuts widget, Control-click it, then click Remove Widget; we found no source that says this keeps the process from running.

## What it can reach

- **Entitlements:** 19, among them protected system storage (1), Network and iCloud (5). They show what it may do, not what it does.
- **Network:** Its entitlements allow iCloud container access through CloudKit; we found no source that says which connections it makes or when.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.shortcuts`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`

**Other:** `com.apple.application-identifier`, `com.apple.developer.ubiquity-container-identifiers`, `com.apple.private.appintents-attribution-override`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.runningboard.assertions.shortcuts`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.shortcuts.background-running`, `com.apple.shortcuts.dialogpresentation`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss ShortcutsWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about ShortcutsWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ShortcutsWidgetExtension%3A%20&process=ShortcutsWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ShortcutsWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/shortcutswidgetextension.md)
