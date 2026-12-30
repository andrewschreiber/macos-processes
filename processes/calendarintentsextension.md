---
name: "CalendarIntentsExtension"
summary: "Probably runs Calendar's App Intents, the actions and event data it offers to Siri, Shortcuts and other system features."
summary_basis: inferred
path: "/System/Applications/Calendar.app/Contents/Extensions/CalendarIntentsExtension.appex/Contents/MacOS/CalendarIntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CalendarIntentsExtension

Probably runs Calendar's App Intents, the actions and event data it offers to Siri, Shortcuts and other system features.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/calendarintentsextension)

## Is CalendarIntentsExtension a virus?

The genuine CalendarIntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.calendar.CalendarIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Calendar.app/Contents/Extensions/CalendarIntentsExtension.appex/Contents/MacOS/CalendarIntentsExtension`.

## Can I disable CalendarIntentsExtension?

- Calendar actions in Shortcuts and Siri would probably fail or disappear. (inferred)

## What does CalendarIntentsExtension do?

This sandboxed extension inside Calendar.app links AppIntents, EventKit and Contacts, with entitlements for calendar data, suggested events and read-only views of the private Intelligence Platform. Apple says App Intents also serve Apple Intelligence, Spotlight and widgets, but no public Apple page describing this extension was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Calendar, Shortcuts, Siri.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 14, among them private user data (4). They show what it may do, not what it does.

<details><summary>All 14 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.calendars`

**Other**

- `application-identifier`
- `com.apple.appprotectiond.read.access`
- `com.apple.intelligenceplatform.EntityResolution`
- `com.apple.intelligenceplatform.View`
- `com.apple.private.appintents-bundle-absolute-paths`
- `com.apple.private.intelligenceplatform.views.read-only`
- `com.apple.private.suggestions.events`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CalendarIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarIntentsExtension%3A%20&process=CalendarIntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarIntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
