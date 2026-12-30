---
name: "ShortcutLiveActivityWidgetExtension"
summary: "Widget extension inside Shortcuts that probably draws the Live Activity the app shows for a shortcut."
summary_basis: inferred
path: "/System/Applications/Shortcuts.app/Contents/PlugIns/ShortcutLiveActivityWidgetExtension.appex/Contents/MacOS/ShortcutLiveActivityWidgetExtension"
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

# ShortcutLiveActivityWidgetExtension

Widget extension inside Shortcuts that probably draws the Live Activity the app shows for a shortcut.

macOS 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/shortcutliveactivitywidgetextension)

## Is ShortcutLiveActivityWidgetExtension a virus?

The genuine ShortcutLiveActivityWidgetExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.shortcuts.ShortcutLiveActivityWidget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Shortcuts.app/Contents/PlugIns/ShortcutLiveActivityWidgetExtension.appex/Contents/MacOS/ShortcutLiveActivityWidgetExtension`.

## Can I disable ShortcutLiveActivityWidgetExtension?

- Shortcuts Live Activities would probably not be drawn. (inferred)

## What does ShortcutLiveActivityWidgetExtension do?

Sandboxed, it links ActivityKit, WidgetKit and SwiftUI, and its entitlements include private Live Activity session rights and access to the Shortcuts service com.apple.siri.VoiceShortcuts.xpc. No launchd job is known for it, and no public description by Apple was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Shortcuts app, Live Activities.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 25, among them credentials and keys (1), Network and iCloud (5). They show what it may do, not what it does.

<details><summary>All 25 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`

**Other**

- `com.apple.developer.ubiquity-container-identifiers`
- `com.apple.intents.extension.discovery`
- `com.apple.intents.uiextension.discovery`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.bypassAuthorizationUI`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.permitMultipleProcessInputs`
- `com.apple.private.sessionkit.presentationAssertionRequester`
- `com.apple.private.sessionkit.remoteActivityAccessor`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.home-relative-path.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.siri.VoiceShortcuts.xpc`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ShortcutLiveActivityWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ShortcutLiveActivityWidgetExtension%3A%20&process=ShortcutLiveActivityWidgetExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ShortcutLiveActivityWidgetExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
