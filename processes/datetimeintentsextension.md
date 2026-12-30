---
name: "DateTimeIntentsExtension"
summary: "Probably offers Date & Time settings, such as the clock and time zone, as system actions through Apple's App Intents framework."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/DateTimeIntentsExtension.appex/Contents/MacOS/DateTimeIntentsExtension"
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

# DateTimeIntentsExtension

Probably offers Date & Time settings, such as the clock and time zone, as system actions through Apple's App Intents framework.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/datetimeintentsextension)

## Is DateTimeIntentsExtension a virus?

The genuine DateTimeIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.settings-intents.DateTimeIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/DateTimeIntentsExtension.appex/Contents/MacOS/DateTimeIntentsExtension`.

## Can I disable DateTimeIntentsExtension?

- Probably only actions that read or change Date & Time settings from outside System Settings; not tested. (inferred)

## What does DateTimeIntentsExtension do?

This sandboxed extension in the system's ExtensionKit folder has an Apple settings-intents identifier, links App Intents, WidgetKit, CoreTime and SystemAdministration, and has entitlements for the time service, time zone updates, Location Services and writing admin configuration. That fits reading and changing these settings, but no Apple page found describes the process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** System Settings \> General \> Date & Time, App Intents actions for settings (inferred).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 12. They show what it may do, not what it does.

<details><summary>All 12 entitlements</summary>

**Other**

- `com.apple.ahp`
- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.status`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.timezoneupdates.tzd.access`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.timed`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about DateTimeIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DateTimeIntentsExtension%3A%20&process=DateTimeIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DateTimeIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
