---
name: "RemindersSpotlightIndexExtension"
summary: "Probably adds your reminders to the Spotlight index, and rebuilds it when the system asks."
summary_basis: inferred
path: "/System/Applications/Reminders.app/Contents/PlugIns/RemindersSpotlightIndexExtension.appex/Contents/MacOS/RemindersSpotlightIndexExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RemindersSpotlightIndexExtension

Probably adds your reminders to the Spotlight index, and rebuilds it when the system asks.

macOS 15, 26, 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/remindersspotlightindexextension)

## Why it gets busy

- Probably when the system asks to regenerate the Reminders index, which Apple says can happen when an app's index is missing or needs updated data. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md), inferred)

## What you can do

- If search misses reminders, users suggest turning off Events & Reminders in System Settings \> Spotlight, restarting, then turning it on again. The reports predate macOS 27, do not name this process, and some users saw no improvement. **Risk:** Reminders may be missing from Spotlight until the category is on and reindexed. (reported)

## Is RemindersSpotlightIndexExtension a virus?

The genuine RemindersSpotlightIndexExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.reminders.spotlightindexextension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Reminders.app/Contents/PlugIns/RemindersSpotlightIndexExtension.appex/Contents/MacOS/RemindersSpotlightIndexExtension`.

## Can I disable RemindersSpotlightIndexExtension?

- Reminders could be missing or outdated in search, because their index may not be regenerated while Reminders is closed. ([developer.apple.com](https://developer.apple.com/documentation/corespotlight/regenerating-your-app-s-indexes-on-demand.md), inferred)

## What does RemindersSpotlightIndexExtension do?

This sandboxed app extension inside Reminders.app, not a launchd job, links Core Spotlight and ReminderKit and holds private entitlements for Core Spotlight and remindd. No source found names it; its match to the reindexing extension type in Apple's developer guide, which can run when the app is not running, is an inference.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Reminders, Spotlight.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.remindd`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.files.user-selected.read-only`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about RemindersSpotlightIndexExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RemindersSpotlightIndexExtension%3A%20&process=RemindersSpotlightIndexExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RemindersSpotlightIndexExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
