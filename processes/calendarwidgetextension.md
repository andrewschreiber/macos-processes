---
name: "CalendarWidgetExtension"
summary: "Probably supplies the content of Apple's Calendar widgets (Up Next, List and Month) on the desktop and in Notification Center."
summary_basis: inferred
path: "/System/Applications/Calendar.app/Contents/PlugIns/CalendarWidgetExtension.appex/Contents/MacOS/CalendarWidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CalendarWidgetExtension

Probably supplies the content of Apple's Calendar widgets (Up Next, List and Month) on the desktop and in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Calendar app, Calendar widgets: Up Next, List and Month, Desktop widgets, Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about CalendarWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarWidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarWidgetExtension%3A%20&process=CalendarWidgetExtension) |

## What it does

It is an app extension inside Calendar.app, built with WidgetKit and SwiftUI. It runs in the app sandbox and has entitlements for calendar and contacts data. Apple says WidgetKit renders widget views in a separate process, so a widget extension is not continually active even when its widget is onscreen. It has no launchd job of its own.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.iCal.CalendarWidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Calendar.app/Contents/PlugIns/CalendarWidgetExtension.appex/Contents/MacOS/CalendarWidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 4.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Calendar widgets would probably stop updating or show old content. (inferred)

**Supported way to turn it off.** To remove Calendar widgets, click the wallpaper, choose Edit Widgets, then click Remove on each one. In Notification Center, Control-click the widget and choose Remove Widget.

## Why it gets busy

- WidgetKit requests a new timeline when the current one ends, at a date the widget set, or when its app requests a reload. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))
- Several Calendar widgets are in use, each with its own WidgetKit reload budget. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))

**Normal or not?** Apple describes widget extensions as not continually active, so the process may come and go. For a widget that is viewed often, Apple says a daily budget typically includes 40 to 70 refreshes, roughly one every 15 to 60 minutes. Reloads while the containing app is in the foreground do not count.

## What you can do

- If the widget stops refreshing, quit Calendar, force quit CalendarWidgetExtension in Activity Monitor, then reopen Calendar. One user reported that the widget updated about a minute later. **Risk:** The widget may stay blank or stale until the extension runs again. One user's workaround, macOS version unknown. ([reported](https://web.archive.org/web/20261116092240/https://discussions.apple.com/thread/255140948), not rechecked)
- If you do not need the widget, click the wallpaper, choose Edit Widgets, then click its Remove button. In Notification Center, Control-click it and choose Remove Widget. **Risk:** You lose the at-a-glance view of events until you add the widget again. ([documented](https://support.apple.com/108996))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars.
- **Entitlements:** 11, among them private user data (5). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-integrations`, `com.apple.private.calendar.allow-suggestions`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`

**Other:** `com.apple.private.canGetAppLinkInfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.security.app-sandbox`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Calendar widget on Mac won't refresh](https://web.archive.org/web/20261116092240/https://discussions.apple.com/thread/255140948) (Apple Community, archived copy): A user describes a workaround for a Calendar widget that stopped refreshing, naming this process.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss CalendarWidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about CalendarWidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarWidgetExtension%3A%20&process=CalendarWidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarWidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/calendarwidgetextension.md)
