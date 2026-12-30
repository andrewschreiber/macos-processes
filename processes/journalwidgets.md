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

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Journal app, Widgets on the desktop and in Notification Center |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about JournalWidgets](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22JournalWidgets%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=JournalWidgets%3A%20&process=JournalWidgets) |

## What it does

It sits in the app's PlugIns folder, links WidgetKit, SwiftUI and AppIntents, runs in the app sandbox without its own launchd job, and has app group entitlements that suggest it shares data with Journal. MacRumors described the iOS 18 Journal widgets as a way to start an entry, see streaks and get writing prompts, but no source found describes the Mac widgets.

**History.** Journal came to the Mac with macOS 26, according to 9to5Mac, but no source found says when this extension first appeared there.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.journal.widgets"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Journal.app/Contents/PlugIns/JournalWidgets.appex/Contents/MacOS/JournalWidgets`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.3 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Journal widgets would probably stop updating or appear empty. (inferred)

## What you can do

- If you added a Journal widget, Control-click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** Loses the widget and its settings until you add it again; not confirmed to stop the process. ([inferred](https://support.apple.com/HT211789))

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard.opensensitiveurl`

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
- What it connects to
- Its files on disk

## Discuss JournalWidgets

Seen it use too much CPU, or know what is missing here? [Open an issue about JournalWidgets](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=JournalWidgets%3A%20&process=JournalWidgets) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22JournalWidgets%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/journalwidgets.md)
