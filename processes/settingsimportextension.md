---
name: "SettingsImportExtension"
summary: "Probably a System Settings helper for Spotlight's search index; Apple does not document it, and its exact job is not confirmed."
summary_basis: inferred
path: "/System/Applications/System Settings.app/Contents/PlugIns/SettingsImportExtension.appex/Contents/MacOS/SettingsImportExtension"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SettingsImportExtension

Probably a System Settings helper for Spotlight's search index; Apple does not document it, and its exact job is not confirmed.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings, Spotlight |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about SettingsImportExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SettingsImportExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SettingsImportExtension%3A%20&process=SettingsImportExtension) |

## What it does

This sandboxed app extension inside the System Settings app links Apple's Core Spotlight framework and holds private Core Spotlight entitlements, which points to search work. It also holds entitlements for App Intents, hosting Settings extensions and read-only access to user-selected files; no public source found explains how these fit together.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systempreferences.SettingsImportExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/System Settings.app/Contents/PlugIns/SettingsImportExtension.appex/Contents/MacOS/SettingsImportExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 21. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.Settings.extension.host`, `com.apple.application-identifier`, `com.apple.frontboard.launchapplications`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.linkd.observationStatusRegistry`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss SettingsImportExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about SettingsImportExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SettingsImportExtension%3A%20&process=SettingsImportExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SettingsImportExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/settingsimportextension.md)
