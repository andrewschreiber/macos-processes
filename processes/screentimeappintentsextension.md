---
name: "ScreenTimeAppIntentsExtension"
summary: "Probably provides Screen Time's App Intents, actions that system features such as Shortcuts can call, in a separate background process."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/ScreenTimeAppIntentsExtension.appex/Contents/MacOS/ScreenTimeAppIntentsExtension"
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

# ScreenTimeAppIntentsExtension

Probably provides Screen Time's App Intents, actions that system features such as Shortcuts can call, in a separate background process.

macOS 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/screentimeappintentsextension)

## Is ScreenTimeAppIntentsExtension a virus?

The genuine ScreenTimeAppIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ScreenTimeAppIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/ScreenTimeAppIntentsExtension.appex/Contents/MacOS/ScreenTimeAppIntentsExtension`.

## Can I disable ScreenTimeAppIntentsExtension?

- Screen Time's App Intents actions would probably fail or be missing; the effect on its other features is not known. (inferred)

## What does ScreenTimeAppIntentsExtension do?

This sandboxed ExtensionKit extension in the system folder links AppIntents, ScreenTimeCore and ScreenTimeUICore, with entitlements for Screen Time data and settings, usage tracking, Family Sharing information and reading the managed settings in effect. No launchd job was found, so the system probably starts it on demand; no public description was found, and which actions it offers is not known.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Screen Time.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 23. They show what it may do, not what it does.

<details><summary>All 23 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.chrono.open-urls-direct`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.default-data-protection`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.team-identifier`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screen-time.persistence`
- `com.apple.private.usage-tracking`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.system-groups`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ScreenTimeAppIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenTimeAppIntentsExtension%3A%20&process=ScreenTimeAppIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenTimeAppIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
