---
name: "IntentsExtension"
summary: "Probably supplies the choices shown when you edit a Calendar widget, from inside Apple's private CalendarWidget framework."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CalendarWidget.framework/PlugIns/IntentsExtension.appex/Contents/MacOS/IntentsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IntentsExtension

Probably supplies the choices shown when you edit a Calendar widget, from inside Apple's private CalendarWidget framework.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Calendar widgets, Edit Widget panel, Calendar app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about IntentsExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IntentsExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IntentsExtension%3A%20&process=IntentsExtension) |

## What it does

This sandboxed app extension links Intents and EventKit, has entitlements for calendar and contacts data, and fits Apple's statement that dynamic widget options once required a separate Intents extension. No public page was found that describes this exact process, and other apps can ship similarly named extensions, so check the full path and signing identifier.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CalendarWidget.IntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CalendarWidget.framework/PlugIns/IntentsExtension.appex/Contents/MacOS/IntentsExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Options in a Calendar widget's Edit panel may be missing or fail to load. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 9, among them private user data (5). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-integrations`, `com.apple.private.calendar.allow-suggestions`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`

**Other:** `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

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

## Discuss IntentsExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about IntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IntentsExtension%3A%20&process=IntentsExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IntentsExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intentsextension.md)
