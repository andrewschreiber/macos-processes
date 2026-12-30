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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | AirDrop, Handoff, AirPlay Receiver, System Settings \> General \> AirDrop & Continuity |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AirDropHandoffIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirDropHandoffIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirDropHandoffIntentsExtension%3A%20&process=AirDropHandoffIntentsExtension) |

## What it does

This sandboxed Apple extension in the system ExtensionKit folder has a signing identifier starting with com.apple.settings-intents, entitlements for AirDrop discovery, AirDrop settings and AirPlay advertising, and links to AppIntents, WidgetKit and ControlCenter. It probably does not handle file transfers, and probably starts on demand, as no launchd job was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.settings-intents.AirDropHandoffIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/AirDropHandoffIntentsExtension.appex/Contents/MacOS/AirDropHandoffIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shortcuts actions or controls for these settings would probably fail or not show their current state. (inferred)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.airplay.allows-set-advertising-access-mode`, `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.private.AuthorizationServices`, `com.apple.private.airdrop.discovery`, `com.apple.private.airdrop.settings`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Change AirDrop & Continuity settings on Mac](https://support.apple.com/guide/mac-help/mchl6a407f99/mac) (support.apple.com): Apple explains each setting in the pane this extension appears to serve, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AirDropHandoffIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about AirDropHandoffIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirDropHandoffIntentsExtension%3A%20&process=AirDropHandoffIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirDropHandoffIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airdrophandoffintentsextension.md)
