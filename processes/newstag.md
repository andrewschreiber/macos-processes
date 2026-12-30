---
name: "NewsTag"
summary: "Probably the Apple News extension behind the News topic widget, which shows stories on a chosen subject on the desktop or in Notification Center."
summary_basis: inferred
path: "/System/Applications/News.app/Contents/PlugIns/NewsTag.appex/Contents/MacOS/NewsTag"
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

# NewsTag

Probably the Apple News extension behind the News topic widget, which shows stories on a chosen subject on the desktop or in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | News app, News widgets, Notification Center, Desktop widgets |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about NewsTag](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsTag%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsTag%3A%20&process=NewsTag) |

## What it does

NewsTag is an app extension inside News.app, and it links Apple's WidgetKit framework. Apple documents two kinds of News widgets on the Mac: Today widgets and Topic widgets. NewsTag probably serves the Topic kind, but no Apple page found names it. It runs in the app sandbox and has entitlements for network access and CloudKit.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.news.tag"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/News.app/Contents/PlugIns/NewsTag.appex/Contents/MacOS/NewsTag`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 17 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.94 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- News topic widgets would probably stop updating or show no stories. (inferred)

## Why it gets busy

- The widget gallery may start it for a live preview, even with no News widget in use, a forum poster suggests. ([reported](https://forums.macrumors.com/threads/newstoday2.2280304), not rechecked)
- It probably uses the network and some CPU when a News topic widget refreshes. (inferred)

## What you can do

- Open Notification Center, Control-click the News widget, then choose Remove Widget. Whether this keeps NewsTag from running is not confirmed. **Risk:** You lose that widget's headlines until you add it again. ([inferred](https://support.apple.com/guide/mac-help/mchl52be5da5/mac))
- Control-click the wallpaper, choose Edit Widgets, then click the Remove button on the News widget. The effect on NewsTag is not confirmed. **Risk:** You lose that widget and its topic choice, but can add it again. ([inferred](https://support.apple.com/guide/mac-help/mchl52be5da5/mac))

## What it can reach

- **Entitlements:** 22, among them Network and iCloud (6). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections and CloudKit access, probably to fetch News stories; no source found lists the servers.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.chrono.open-urls-direct`, `com.apple.itunesstored.private`, `com.apple.news.ScoringService.allow`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.applemediaservices`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.proactive.eventtracker`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [NewsToday2](https://forums.macrumors.com/threads/newstoday2.2280304) (MacRumors Forums): A user finds NewsTag and NewsToday2 in Activity Monitor; others discuss why they run.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss NewsTag

Seen it use too much CPU, or know what is missing here? [Open an issue about NewsTag](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsTag%3A%20&process=NewsTag) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsTag%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/newstag.md)
