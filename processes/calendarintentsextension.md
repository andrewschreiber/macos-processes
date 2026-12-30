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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Calendar, Shortcuts, Siri |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CalendarIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarIntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarIntentsExtension%3A%20&process=CalendarIntentsExtension) |

## What it does

This sandboxed extension inside Calendar.app links AppIntents, EventKit and Contacts, with entitlements for calendar data, suggested events and read-only views of the private Intelligence Platform. Apple says App Intents also serve Apple Intelligence, Spotlight and widgets, but no public Apple page describing this extension was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.calendar.CalendarIntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Calendar.app/Contents/Extensions/CalendarIntentsExtension.appex/Contents/MacOS/CalendarIntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Calendar actions in Shortcuts and Siri would probably fail or disappear. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars.
- **Entitlements:** 14, among them private user data (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-integrations`, `com.apple.private.calendar.allow-suggestions`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.calendars`

**Other:** `application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.View`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.suggestions.events`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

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

## Discuss CalendarIntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about CalendarIntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarIntentsExtension%3A%20&process=CalendarIntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarIntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/calendarintentsextension.md)
