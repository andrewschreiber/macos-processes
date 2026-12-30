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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/intentsextension)

## Is IntentsExtension a virus?

The genuine IntentsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CalendarWidget.IntentsExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CalendarWidget.framework/PlugIns/IntentsExtension.appex/Contents/MacOS/IntentsExtension`.

## Can I disable IntentsExtension?

- Options in a Calendar widget's Edit panel may be missing or fail to load. (inferred)

## What does IntentsExtension do?

This sandboxed app extension links Intents and EventKit, has entitlements for calendar and contacts data, and fits Apple's statement that dynamic widget options once required a separate Intents extension. No public page was found that describes this exact process, and other apps can ship similarly named extensions, so check the full path and signing identifier.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Calendar widgets, Edit Widget panel, Calendar app.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 9, among them private user data (5). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.calendar.allow-integrations`
- `com.apple.private.calendar.allow-suggestions`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.addressbook`
- `com.apple.security.personal-information.calendars`

**Other**

- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about IntentsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IntentsExtension%3A%20&process=IntentsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IntentsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
