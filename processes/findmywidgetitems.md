---
name: "FindMyWidgetItems"
summary: "Probably the Find My widget extension that supplies the Items widget, which shows where an AirTag or other item is."
summary_basis: inferred
path: "/System/Applications/FindMy.app/Contents/PlugIns/FindMyWidgetItems.appex/Contents/MacOS/FindMyWidgetItems"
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

# FindMyWidgetItems

Probably the Find My widget extension that supplies the Items widget, which shows where an AirTag or other item is.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Find My app, Find My Items widget, Notification Center and desktop widgets, AirTag and other Find My items |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about FindMyWidgetItems](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyWidgetItems%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyWidgetItems%3A%20&process=FindMyWidgetItems) |

## What it does

This sandboxed extension inside FindMy.app links WidgetKit, SwiftUI and AppIntents, and has no launchd job of its own. Its entitlements cover contacts, the Find My location and friendship services, and the beacon manager and owner session services of searchpartyd, from which it probably reads item data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.findmy.FindMyWidgetItems"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/FindMy.app/Contents/PlugIns/FindMyWidgetItems.appex/Contents/MacOS/FindMyWidgetItems`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Items widget would probably show old content or stay empty. (inferred)

**Supported way to turn it off.** To remove the widget, Control-click it and choose Remove Widget. To hide all desktop widgets, clear On Desktop in System Settings \> Desktop & Dock \> Widgets.

## Why it gets busy

- Probably starts when a Find My Items widget needs new content. (inferred)

## What you can do

- If the widget misbehaves, Control-click it, choose Remove Widget, then add it again with Edit Widgets. Apple documents these controls, but no source confirms that this fixes a fault in this process. **Risk:** Loses the widget's position and chosen item. ([inferred](https://support.apple.com/108996))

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Find My User Guide for Mac: Find My widgets](https://support.apple.com/en-ph/guide/findmy-mac/fmmb6deaa8be/4.0/mac/15.0) (support.apple.com): Apple's page on the Find My widgets pictures the Items widget but does not name the process.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss FindMyWidgetItems

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyWidgetItems](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyWidgetItems%3A%20&process=FindMyWidgetItems) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyWidgetItems%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmywidgetitems.md)
