---
name: "AirDropHandoffIntentsExtension"
summary: "Probably lets macOS read and change AirDrop, Handoff and AirPlay Receiver settings through App Intents, used by Shortcuts and Control Center."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/AirDropHandoffIntentsExtension.appex/Contents/MacOS/AirDropHandoffIntentsExtension"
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

# AirDropHandoffIntentsExtension

Probably lets macOS read and change AirDrop, Handoff and AirPlay Receiver settings through App Intents, used by Shortcuts and Control Center.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/airdrophandoffintentsextension)

## Is AirDropHandoffIntentsExtension a virus?

The genuine AirDropHandoffIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.settings-intents.AirDropHandoffIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/AirDropHandoffIntentsExtension.appex/Contents/MacOS/AirDropHandoffIntentsExtension`.

## Can I disable AirDropHandoffIntentsExtension?

- Shortcuts actions or controls for these settings would probably fail or not show their current state. (inferred)

## What does AirDropHandoffIntentsExtension do?

This sandboxed Apple extension in the system ExtensionKit folder has a signing identifier starting with com.apple.settings-intents, entitlements for AirDrop discovery, AirDrop settings and AirPlay advertising, and links to AppIntents, WidgetKit and ControlCenter. It probably does not handle file transfers, and probably starts on demand, as no launchd job was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** AirDrop, Handoff, AirPlay Receiver, System Settings \> General \> AirDrop & Continuity.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Other**

- `com.apple.airplay.allows-set-advertising-access-mode`
- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.airdrop.discovery`
- `com.apple.private.airdrop.settings`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Change AirDrop & Continuity settings on Mac](https://support.apple.com/guide/mac-help/mchl6a407f99/mac) (support.apple.com): Apple explains each setting in the pane this extension appears to serve, without naming the process.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AirDropHandoffIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirDropHandoffIntentsExtension%3A%20&process=AirDropHandoffIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirDropHandoffIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
