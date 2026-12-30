---
name: "DockControls"
summary: "Apple app extension inside Dock.app that probably supplies the Dock's controls to Control Center and the menu bar."
summary_basis: inferred
path: "/System/Library/CoreServices/Dock.app/Contents/PlugIns/DockControls.appex/Contents/MacOS/DockControls"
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

# DockControls

Apple app extension inside Dock.app that probably supplies the Dock's controls to Control Center and the menu bar.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about DockControls](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DockControls%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DockControls%3A%20&process=DockControls) |

## What it does

This sandboxed extension in Dock.app's PlugIns folder links WidgetKit, SwiftUI and AppIntents, the frameworks apps use to offer controls, but which controls it offers is not confirmed. A sandbox exception lets it look up named system services, so it probably passes requests to another process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dock.controls"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dock.app/Contents/PlugIns/DockControls.appex/Contents/MacOS/DockControls`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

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

## Discuss DockControls

Seen it use too much CPU, or know what is missing here? [Open an issue about DockControls](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DockControls%3A%20&process=DockControls) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DockControls%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dockcontrols.md)
