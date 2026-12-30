---
name: "DesktopSettingsIntents"
summary: "Probably lets Shortcuts, widgets or other system features read and change Desktop & Dock settings, such as Stage Manager."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/DesktopSettingsIntents.appex/Contents/MacOS/DesktopSettingsIntents"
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

# DesktopSettingsIntents

Probably lets Shortcuts, widgets or other system features read and change Desktop & Dock settings, such as Stage Manager.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Desktop & Dock settings, Stage Manager, Default web browser, Shortcuts |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DesktopSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopSettingsIntents%3A%20&process=DesktopSettingsIntents) |

## What it does

This sandboxed app extension in the system ExtensionKit folder, not a launchd job, links Apple's AppIntents, WidgetKit and WindowManager frameworks. Its entitlements include private window manager access and permission to change default handlers, probably for the default web browser choice; no Apple page or independent write-up naming it was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.desktopsettings.DesktopSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/DesktopSettingsIntents.appex/Contents/MacOS/DesktopSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shortcuts actions or controls for these settings would probably fail. (inferred)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.chronoservices`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.launchservices.changedefaulthandlers`, `com.apple.private.replicator.controller`, `com.apple.private.windowmanager`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss DesktopSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about DesktopSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DesktopSettingsIntents%3A%20&process=DesktopSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DesktopSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/desktopsettingsintents.md)
