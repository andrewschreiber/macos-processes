---
name: "FindMyWidgetPeople"
summary: "Probably the Find My app's extension for the People widget, which shows where friends who share their location are."
summary_basis: inferred
path: "/System/Applications/FindMy.app/Contents/PlugIns/FindMyWidgetPeople.appex/Contents/MacOS/FindMyWidgetPeople"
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

# FindMyWidgetPeople

Probably the Find My app's extension for the People widget, which shows where friends who share their location are.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Find My app, Find My widgets on the desktop, Find My widgets in Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about FindMyWidgetPeople](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyWidgetPeople%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyWidgetPeople%3A%20&process=FindMyWidgetPeople) |

## What it does

It links WidgetKit and SwiftUI, runs in the app sandbox, and has entitlements for Find My friendship and location services and contacts. No launchd job is listed for it, and Apple does not describe it by name in the pages checked.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.FindMyWidgetPeople"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/FindMy.app/Contents/PlugIns/FindMyWidgetPeople.appex/Contents/MacOS/FindMyWidgetPeople`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.21 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The People widget would probably stop getting new content. (inferred)

**Supported way to turn it off.** No switch for this process alone was found. To hide all desktop widgets, deselect the Show Widgets checkboxes in System Settings \> Desktop & Dock \> Widgets.

## Why it gets busy

- The system asks for new widget content, which Apple says WidgetKit spreads over the day within a budget. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))

**Normal or not?** Short periods of activity fit Apple's general WidgetKit guidance, which says a widget extension is not continually active, even while its widget is on screen.

## What you can do

- If it misbehaves, remove the Find My People widget. In Notification Center, Control-click it and choose Remove Widget. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** No at-a-glance view of friends' locations until you add the widget again. Not confirmed to stop the process. ([inferred](https://support.apple.com/en-us/108996))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 27, among them private user data (2), Network and iCloud (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Network and iCloud:** `com.apple.icloud.searchparty.ownersession.fmipitemaccess`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.icloud.searchpartyd.beaconsharing.access`, `com.apple.icloud.searchpartyd.ownersession`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.chrono.invalidate-timelines`, `com.apple.chrono.open-urls-direct`, `com.apple.chronoservices`, `com.apple.developer.default-data-protection`, `com.apple.findmy.findmylocate.friendshipservice`, `com.apple.findmy.findmylocate.locationservice`, `com.apple.findmy.findmylocate.settings`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-attribution-override`, `com.apple.private.appintents.attribution.bundle-identifier`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.security.system-application`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.springboard.opensensitiveurl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss FindMyWidgetPeople

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyWidgetPeople](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyWidgetPeople%3A%20&process=FindMyWidgetPeople) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyWidgetPeople%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmywidgetpeople.md)
