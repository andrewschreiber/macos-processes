---
name: "NewsToday2"
summary: "Runs the Apple News widgets, which show top stories and chosen topics in Notification Center or on the desktop."
summary_basis: reported
path: "/System/Applications/News.app/Contents/PlugIns/NewsToday2.appex/Contents/MacOS/NewsToday2"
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

# NewsToday2

Runs the Apple News widgets, which show top stories and chosen topics in Notification Center or on the desktop.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | News app, News Today widget, News Topic widget, Notification Center, Desktop widgets |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about NewsToday2](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsToday2%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsToday2%3A%20&process=NewsToday2) |

## What it does

It is a legitimate app extension inside News.app, with the signing identifier com.apple.news.widget and no launchd job. It links WidgetKit and several private News frameworks, and users report that it can run even when they never open News.

**History.** A MacRumors thread about macOS 11 Big Sur lists it at the same path; no source was found for its first release.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.news.widget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/News.app/Contents/PlugIns/NewsToday2.appex/Contents/MacOS/NewsToday2`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 16 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.61 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- News widgets would probably stop updating or show no stories. (inferred)

**Supported way to turn it off.** No dedicated switch was found. To stop using the feature, Control-click the News widget in Notification Center, choose Remove Widget, and remove any on the desktop.

## Why it gets busy

- A News widget is in Notification Center or on the desktop, even if you do not use News. ([reported](https://osxdaily.com/2024/03/27/disable-newstoday2-mac/))
- The widget editor is opened; one user saw the News plug-ins start then with no News widget installed. ([reported](https://forums.macrumors.com/threads/is-there-any-way-to-delete-news-app-on-monterey.2334508/page-2), not rechecked)

## What you can do

- Remove every News widget. In Notification Center, Control-click it and choose Remove Widget; on the desktop, Control-click the wallpaper, choose Edit Widgets, then click its Remove button. **Risk:** You lose headlines there, but can add the widget again. ([documented](https://support.apple.com/108996))
- Quit News, remove the News widgets, then quit NewsToday2 in Activity Monitor if it still runs. **Risk:** The article does not say whether it stays closed. ([reported](https://osxdaily.com/2024/03/27/disable-newstoday2-mac/))

## What it can reach

- **Entitlements:** 24, among them Network and iCloud (6). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections and iCloud (CloudKit), probably to fetch stories. No source was found that lists the servers it contacts.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.chrono.open-urls-direct`, `com.apple.itunesstored.private`, `com.apple.news.ScoringService.allow`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.appintents-attribution-override`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.proactive.ProactiveSuggestionClientModel.xpc`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [NewsToday2: What it is & How to Disable NewsToday2 on Mac](https://osxdaily.com/2024/03/27/disable-newstoday2-mac/) (OS X Daily, 2024-03-27): Steps for removing the widgets and quitting the process, with reader comments.
2. [Is there any way to delete News app on Monterey?](https://forums.macrumors.com/threads/is-there-any-way-to-delete-news-app-on-monterey.2334508/page-2) (MacRumors Forums): A user describes when the News plug-ins start and return, and how newsd behaved after widget removal.
3. [NewsToday2](https://forums.macrumors.com/threads/newstoday2.2280304) (MacRumors Forums): Users trace it to News.app and discuss why it may run without a widget.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss NewsToday2

Seen it use too much CPU, or know what is missing here? [Open an issue about NewsToday2](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsToday2%3A%20&process=NewsToday2) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsToday2%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/newstoday2.md)
