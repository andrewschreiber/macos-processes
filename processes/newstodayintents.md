---
name: "NewsTodayIntents"
summary: "Extension inside the News app that probably handles configurable options of Apple News widgets, such as a Topic widget's topic."
summary_basis: inferred
path: "/System/Applications/News.app/Contents/PlugIns/NewsTodayIntents.appex/Contents/MacOS/NewsTodayIntents"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NewsTodayIntents

Extension inside the News app that probably handles configurable options of Apple News widgets, such as a Topic widget's topic.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple News, News widgets on the desktop and in Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about NewsTodayIntents](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsTodayIntents%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsTodayIntents%3A%20&process=NewsTodayIntents) |

## What it does

The sandboxed extension sits in the PlugIns folder of News.app, has the signing identifier com.apple.news.widgetintents, and links Apple's Intents framework and several private News frameworks. No Apple page found describes it by name, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.news.widgetintents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/News.app/Contents/PlugIns/NewsTodayIntents.appex/Contents/MacOS/NewsTodayIntents`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.29 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Setting a News Topic widget's topic would probably fail. (inferred)

## What you can do

- If it keeps appearing and you do not use News widgets, Control-click each one in Notification Center and choose Remove Widget. For desktop widgets, click the wallpaper, choose Edit Widgets, then click Remove. **Risk:** You lose the widget and its chosen topic; the process may still run, as its link to widgets is inferred. ([inferred](https://support.apple.com/108996))

## What it can reach

- **Entitlements:** 21, among them Network and iCloud (7). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, iCloud (CloudKit) and push notifications. The servers it contacts are not documented in the sources found.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.itunesstored.private`, `com.apple.news.ScoringService.allow`, `com.apple.pegasus.context`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.shared-preference.read-write`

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
- Its files on disk

## Discuss NewsTodayIntents

Seen it use too much CPU, or know what is missing here? [Open an issue about NewsTodayIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NewsTodayIntents%3A%20&process=NewsTodayIntents) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NewsTodayIntents%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/newstodayintents.md)
