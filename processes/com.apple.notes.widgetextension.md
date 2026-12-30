---
name: "com.apple.Notes.WidgetExtension"
summary: "Probably supplies the content of Apple Notes widgets, which show a note or folder on the desktop or in Notification Center."
summary_basis: inferred
path: "/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.WidgetExtension.appex/Contents/MacOS/com.apple.Notes.WidgetExtension"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Notes.WidgetExtension

Probably supplies the content of Apple Notes widgets, which show a note or folder on the desktop or in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Notes app, Notes widgets on the desktop, Notes widgets in Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.Notes.WidgetExtension](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.WidgetExtension%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.WidgetExtension%3A%20&process=com.apple.Notes.WidgetExtension) |

## What it does

It is an app extension inside the built-in Notes app, and it links Apple's WidgetKit framework and private Notes frameworks. Apple documents two Notes widgets for Mac: the Folder widget shows a folder, and the Note widget shows a note. In Apple's widget design, a separate process draws the widget, and the extension supplies its content when the system asks. No launchd job was found for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Notes.WidgetExtension"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Notes.app/Contents/PlugIns/com.apple.Notes.WidgetExtension.appex/Contents/MacOS/com.apple.Notes.WidgetExtension`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.45 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Notes widgets would probably stop updating or show no content. (inferred)

**Supported way to turn it off.** No switch for Notes widgets alone was found. System Settings \> Desktop & Dock \> Widgets \> Show Widgets hides all desktop widgets.

## Why it gets busy

- A widget reload. The system budgets these, typically 40 to 70 a day for a widget that is viewed often. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))
- Several Notes widgets in use, as each has its own reload budget. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))
- Probably edits to notes, because an app can request a widget reload when its data changes. ([inferred](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))

**Normal or not?** Apple says a widget extension is not continually active, even when its widget is on screen. Short, repeated activity fits that design; long, constant activity does not.

## What you can do

- Remove the Notes widget from the desktop: click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** You lose the quick view and must choose the note or folder again if you add the widget back. ([documented](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac))
- Open Notification Center, Control-click the Notes widget, then choose Remove Widget. **Risk:** The note or folder no longer shows there. ([documented](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 21, among them private user data (2), protected system storage (1), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** Not documented. Its entitlements allow outgoing connections and it links CloudKit, so it can probably reach iCloud for Notes data.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.Notes`

**Network and iCloud:** `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.security.network.client`

**Other:** `com.apple.authkit.client.internal`, `com.apple.developer.maps`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.accounts.allaccounts`, `com.apple.private.iaaccounts`, `com.apple.private.pluginkit.persona`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Notes User Guide for Mac: Notes widgets](https://support.apple.com/guide/notes/apdc28344070/mac) (support.apple.com): Apple's page on the Folder and Note widgets; does not name the process.
2. [Keeping a widget up to date](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date) (developer.apple.com): Explains when the system wakes widget extensions and how it limits reloads; does not name this process.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss com.apple.Notes.WidgetExtension

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Notes.WidgetExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Notes.WidgetExtension%3A%20&process=com.apple.Notes.WidgetExtension) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Notes.WidgetExtension%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.notes.widgetextension.md)
