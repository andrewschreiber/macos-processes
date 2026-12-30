---
name: "JournalWidgets"
summary: "App extension inside Journal.app that probably supplies the widgets of Apple's Journal app."
summary_basis: inferred
path: "/System/Applications/Journal.app/Contents/PlugIns/JournalWidgets.appex/Contents/MacOS/JournalWidgets"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# JournalWidgets

App extension inside Journal.app that probably supplies the widgets of Apple's Journal app.

macOS 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/journalwidgets)

## What you can do

- If you added a Journal widget, Control-click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** Loses the widget and its settings until you add it again; not confirmed to stop the process. ([support.apple.com](https://support.apple.com/HT211789), inferred)

## Is JournalWidgets a virus?

The genuine JournalWidgets is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.journal.widgets"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Journal.app/Contents/PlugIns/JournalWidgets.appex/Contents/MacOS/JournalWidgets`.

## Can I disable JournalWidgets?

- Journal widgets would probably stop updating or appear empty. (inferred)

## What does JournalWidgets do?

It sits in the app's PlugIns folder, links WidgetKit, SwiftUI and AppIntents, runs in the app sandbox without its own launchd job, and has app group entitlements that suggest it shares data with Journal. MacRumors described the iOS 18 Journal widgets as a way to start an entry, see streaks and get writing prompts, but no source found describes the Mac widgets.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Journal app, Widgets on the desktop and in Notification Center.

**History.** Journal came to the Mac with macOS 26, according to 9to5Mac, but no source found says when this extension first appeared there.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.3 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.springboard.opensensitiveurl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about JournalWidgets](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=JournalWidgets%3A%20&process=JournalWidgets) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22JournalWidgets%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
