---
name: "PodcastsWidget"
summary: "Probably the Apple Podcasts extension that supplies content for widgets, such as Up Next, on the desktop and in Notification Center."
summary_basis: inferred
path: "/System/Applications/Podcasts.app/Contents/PlugIns/PodcastsWidget.appex/Contents/MacOS/PodcastsWidget"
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

# PodcastsWidget

Probably the Apple Podcasts extension that supplies content for widgets, such as Up Next, on the desktop and in Notification Center.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Podcasts, Podcasts widgets, Up Next widget, Notification Center, Desktop widgets |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about PodcastsWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PodcastsWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PodcastsWidget%3A%20&process=PodcastsWidget) |

## What it does

It is a sandboxed app extension inside Podcasts.app, not a launchd job, and links WidgetKit, SwiftUI and AppIntents, which fits a widget with playback controls. No source found describes it by name, so its role is read from its path, frameworks and Apple's widget pages.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.podcasts.widget"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Podcasts.app/Contents/PlugIns/PodcastsWidget.appex/Contents/MacOS/PodcastsWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.61 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Podcasts widgets would probably stop updating or show no current content. (inferred)
- Resuming or starting episodes from the Up Next widget would probably fail. (inferred)

**Supported way to turn it off.** Control-click the Podcasts widget on the desktop or in Notification Center, then choose Remove Widget. No switch that turns off the extension itself was found.

## Why it gets busy

- Scheduled widget reloads, which Apple says use extra networking and processing. ([documented](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))
- Probably more reloads while Podcasts is in the foreground or playing audio, when WidgetKit does not count them against the widget's budget. ([inferred](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date.md))

**Normal or not?** Apple says widget extensions are not continually active, even with the widget on screen, so short runs around updates fit. This is general WidgetKit behavior, not a statement about this process.

## What you can do

- Control-click the Podcasts widget on the desktop or in Notification Center, then choose Remove Widget. This should give the extension fewer reasons to run. **Risk:** No episode view or playback shortcut until you add the widget again. ([inferred](https://support.apple.com/108996))

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.applemediaservices`, `com.apple.private.security.restricted-application-groups`, `com.apple.runningboard.assertions.coredata`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.siri.VoiceShortcuts.xpc`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use the Podcasts widget on Mac](https://support.apple.com/guide/podcasts/podd2d9d8f5c/1.1.0/mac/15.0) (Apple Support): Apple's Podcasts widget guide, which does not name the process.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss PodcastsWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about PodcastsWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PodcastsWidget%3A%20&process=PodcastsWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PodcastsWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/podcastswidget.md)
