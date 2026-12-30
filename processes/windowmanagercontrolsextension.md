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

macOS 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/windowmanagercontrolsextension)

## Is WindowManagerControlsExtension a virus?

The genuine WindowManagerControlsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.WindowManager.controls"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/WindowManager.app/Contents/PlugIns/WindowManagerControlsExtension.appex/Contents/MacOS/WindowManagerControlsExtension`.

## Can I disable WindowManagerControlsExtension?

- Those controls would probably be missing or stop responding. (inferred)

## What does WindowManagerControlsExtension do?

This sandboxed extension inside Apple's WindowManager.app links WidgetKit, SwiftUI and AppIntents, which fits system controls, and its private entitlements for the window manager and space management mean it can probably pass a user's choice to WindowManager. No Apple page or independent article about it was found, and exactly which controls it provides is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Control Center (inferred), Stage Manager (inferred).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.private.windowmanager`
- `com.apple.private.windowmanager.spacemanagement`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about WindowManagerControlsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowManagerControlsExtension%3A%20&process=WindowManagerControlsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowManagerControlsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
