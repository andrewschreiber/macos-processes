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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings \> General \> Date & Time, App Intents actions for settings (inferred) |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DateTimeIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DateTimeIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DateTimeIntentsExtension%3A%20&process=DateTimeIntentsExtension) |

## What it does

This sandboxed extension in the system's ExtensionKit folder has an Apple settings-intents identifier, links App Intents, WidgetKit, CoreTime and SystemAdministration, and has entitlements for the time service, time zone updates, Location Services and writing admin configuration. That fits reading and changing these settings, but no Apple page found describes the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.settings-intents.DateTimeIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/DateTimeIntentsExtension.appex/Contents/MacOS/DateTimeIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably only actions that read or change Date & Time settings from outside System Settings; not tested. (inferred)

## What it can reach

- **Entitlements:** 12. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.ahp`, `com.apple.chrono.effectiveContainerBundleIdentifier`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.status`, `com.apple.private.admin.writeconfig`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.timezoneupdates.tzd.access`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.timed`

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

## Discuss DateTimeIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about DateTimeIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DateTimeIntentsExtension%3A%20&process=DateTimeIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DateTimeIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/datetimeintentsextension.md)
