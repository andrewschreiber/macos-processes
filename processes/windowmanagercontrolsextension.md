---
name: "WindowManagerControlsExtension"
summary: "Probably supplies window management controls, such as a Stage Manager switch, for Control Center or the menu bar."
summary_basis: inferred
path: "/System/Library/CoreServices/WindowManager.app/Contents/PlugIns/WindowManagerControlsExtension.appex/Contents/MacOS/WindowManagerControlsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WindowManagerControlsExtension

Probably supplies window management controls, such as a Stage Manager switch, for Control Center or the menu bar.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Control Center (inferred), Stage Manager (inferred) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about WindowManagerControlsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowManagerControlsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowManagerControlsExtension%3A%20&process=WindowManagerControlsExtension) |

## What it does

This sandboxed extension inside Apple's WindowManager.app links WidgetKit, SwiftUI and AppIntents, which fits system controls, and its private entitlements for the window manager and space management mean it can probably pass a user's choice to WindowManager. No Apple page or independent article about it was found, and exactly which controls it provides is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WindowManager.controls"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/WindowManager.app/Contents/PlugIns/WindowManagerControlsExtension.appex/Contents/MacOS/WindowManagerControlsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Those controls would probably be missing or stop responding. (inferred)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.windowmanager`, `com.apple.private.windowmanager.spacemanagement`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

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

## Discuss WindowManagerControlsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about WindowManagerControlsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowManagerControlsExtension%3A%20&process=WindowManagerControlsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowManagerControlsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/windowmanagercontrolsextension.md)
