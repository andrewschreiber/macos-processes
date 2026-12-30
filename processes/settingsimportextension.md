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

macOS 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/settingsimportextension)

## Is SettingsImportExtension a virus?

The genuine SettingsImportExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.systempreferences.SettingsImportExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/System Settings.app/Contents/PlugIns/SettingsImportExtension.appex/Contents/MacOS/SettingsImportExtension`.

## What does SettingsImportExtension do?

This sandboxed app extension inside the System Settings app links Apple's Core Spotlight framework and holds private Core Spotlight entitlements, which points to search work. It also holds entitlements for App Intents, hosting Settings extensions and read-only access to user-selected files; no public source found explains how these fit together.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** System Settings, Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 21. They show what it may do, not what it does.

<details><summary>All 21 entitlements</summary>

**Other**

- `com.apple.Settings.extension.host`
- `com.apple.application-identifier`
- `com.apple.frontboard.launchapplications`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.usage_oracle`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.linkd.observationStatusRegistry`
- `com.apple.runningboard.assertions.siri`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SettingsImportExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SettingsImportExtension%3A%20&process=SettingsImportExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SettingsImportExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
