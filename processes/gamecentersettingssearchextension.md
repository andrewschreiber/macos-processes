---
name: "GameCenterSettingsSearchExtension"
summary: "Probably makes Game Center settings findable in search, such as in System Settings. No public source describes it."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/GameCenterSettingsSearchExtension.appex/Contents/MacOS/GameCenterSettingsSearchExtension"
kind: app extension
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# GameCenterSettingsSearchExtension

Probably makes Game Center settings findable in search, such as in System Settings. No public source describes it.

macOS 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/gamecentersettingssearchextension)

## Is GameCenterSettingsSearchExtension a virus?

The genuine GameCenterSettingsSearchExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.GameCenter.Settings.SearchExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/GameCenterSettingsSearchExtension.appex/Contents/MacOS/GameCenterSettingsSearchExtension`.

## Can I disable GameCenterSettingsSearchExtension?

- Game Center settings may be missing from search results. (inferred)

## What does GameCenterSettingsSearchExtension do?

This sandboxed Apple app extension in the system ExtensionKit folder, not a launchd job, links the AppIntents framework and has a private entitlement for App Intents attribution to a bundle identifier. Its identifier, frameworks and entitlements, not Apple documentation, suggest that it offers Game Center settings to the system as App Intents content.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Game Center, System Settings.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about GameCenterSettingsSearchExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=GameCenterSettingsSearchExtension%3A%20&process=GameCenterSettingsSearchExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22GameCenterSettingsSearchExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
