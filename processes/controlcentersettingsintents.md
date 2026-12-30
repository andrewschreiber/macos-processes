---
name: "ControlCenterSettingsIntents"
summary: "Probably lets the system read and change Control Center and menu bar settings through App Intents, which underlies Shortcuts and Siri actions."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/ControlCenterSettingsIntents.appex/Contents/MacOS/ControlCenterSettingsIntents"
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

# ControlCenterSettingsIntents

Probably lets the system read and change Control Center and menu bar settings through App Intents, which underlies Shortcuts and Siri actions.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Control Center, Menu bar |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about ControlCenterSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlCenterSettingsIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlCenterSettingsIntents%3A%20&process=ControlCenterSettingsIntents) |

## What it does

This sandboxed Apple extension in the system ExtensionKit folder links the AppIntents, ControlCenter and MenuBarClient frameworks, with private access to network extension configuration and write access to some shared preferences. No public Apple page describing it was found, so its exact actions are not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.controlcenter.ControlCenterSettingsIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/ControlCenterSettingsIntents.appex/Contents/MacOS/ControlCenterSettingsIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 11, among them Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.networkextension.configuration`

**Other:** `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.admin.writeconfig.usersme`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss ControlCenterSettingsIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about ControlCenterSettingsIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlCenterSettingsIntents%3A%20&process=ControlCenterSettingsIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlCenterSettingsIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/controlcentersettingsintents.md)
