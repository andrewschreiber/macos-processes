---
name: "JournalWidgetsSecure"
summary: "Probably supplies widgets for Apple's Journal app, as a WidgetKit extension inside Journal.app."
summary_basis: inferred
path: "/System/Applications/Journal.app/Contents/PlugIns/JournalWidgetsSecure.appex/Contents/MacOS/JournalWidgetsSecure"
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

# JournalWidgetsSecure

Probably supplies widgets for Apple's Journal app, as a WidgetKit extension inside Journal.app.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Journal app, Widgets |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about JournalWidgetsSecure](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22JournalWidgetsSecure%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=JournalWidgetsSecure%3A%20&process=JournalWidgetsSecure) |

## What it does

No page describing the process was found, so this entry rests on its path, entitlements (App Sandbox, application groups, default data protection) and linked frameworks. It links MobileKeyBag, so its work may depend on whether protected data is available, and what separates it from any other Journal widget extension is not known.

**History.** Journal came to the Mac with macOS 26 Tahoe; no source found says when this extension was added.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.journal.widgets.secure"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Journal.app/Contents/PlugIns/JournalWidgetsSecure.appex/Contents/MacOS/JournalWidgetsSecure`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Journal widgets would probably stop updating or appear empty. (inferred)

## What you can do

- Control-click the desktop, choose Edit Widgets, then click the Remove button on the Journal widget. In Notification Center, Control-click the widget and choose Remove Widget. **Risk:** You lose the widget until you add it again. Apple documents the steps, but no source confirms they stop this process. ([inferred](https://support.apple.com/108996))

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.developer.default-data-protection`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`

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

## Discuss JournalWidgetsSecure

Seen it use too much CPU, or know what is missing here? [Open an issue about JournalWidgetsSecure](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=JournalWidgetsSecure%3A%20&process=JournalWidgetsSecure) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22JournalWidgetsSecure%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/journalwidgetssecure.md)
