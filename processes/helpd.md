---
name: "helpd"
summary: "Registers the Help books of macOS and installed apps and keeps the indexes that the help viewer uses."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/HelpData.framework/Versions/A/Resources/helpd"
kind: agent
launchd_labels: ["com.apple.helpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# helpd

Registers the Help books of macOS and installed apps and keeps the indexes that the help viewer uses.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Help menu in apps, Help books of installed apps, Tips app, which took over from Help Viewer in macOS Ventura |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about helpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22helpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=helpd%3A%20&process=helpd) |

## What it does

Apple's man page calls helpd an agent that manages software documentation and says users should not run it manually. Howard Oakley of The Eclectic Light Company describes it as an on-demand service that runs as the user, activated by file system events when an app is added to a watched Applications folder.

**History.** The help system and the contents of the helpd cache changed between macOS 10.13 and 10.13.4. In Ventura, Apple revised help again and renamed HelpViewer to Tips.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.helpd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/HelpData.framework/Versions/A/Resources/helpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Help books of new or updated apps would probably not be registered, so their help could fail to open. ([inferred](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/))
- Help opened from an app's Help menu would probably be missing or out of date, because the viewer relies on helpd's data. ([inferred](https://eclecticlight.co/2018/04/30/high-sierras-new-improved-help-system-diagrammed/))

## Why it gets busy

- An app is added to /Applications or /Applications/Utilities, and helpd checks it for a Help book. ([reported](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/))
- Help with online content is opened, and helpd updates its databases. ([reported](https://eclecticlight.co/2018/04/30/high-sierras-new-improved-help-system-diagrammed/))
- Some Big Sur users reported long periods of high CPU use that restarted when they opened any app's Help menu. ([reported](https://forums.macrumors.com/threads/helpd-process-problem.2276211/page-2), not rechecked)

**Normal or not?** It runs on demand, mostly in the background. One 2023 test found that it can take about ten seconds to deal with a Help book.

## What you can do

- In Ventura, if a new or updated app shows a help error, avoid its Help menu for ten minutes, then retry. **Risk:** No data risk. Written for Ventura; may not help on other versions. Apps outside the watched folders may not be registered. ([reported](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/))
- Run hiutil -P in Terminal as the affected user to end Help Viewer and helpd if running, then purge the help caches. **Risk:** Open help windows close, and help indexes must be rebuilt. The man page used dates from 2019, so check man hiutil first. ([documented](https://keith.github.io/xcode-man-pages/hiutil.1.html))

## What it can reach

- **Entitlements:** 11. They show what it may do, not what it does.
- **Mach services:** `com.apple.helpd`.
- **Network:** Its cache folder on macOS 13.3.1 recorded the last connection to help.apple.com. helpd is reported to refresh the online content that many Help books use. No full list of servers was found.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.corespotlight.privateindex.unsandboxed`, `com.apple.private.apd.can-use-auth-agent`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.tips.allow`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.tipsd.tips-app-access`

</details>

## Files

- `~/Library/Caches/com.apple.helpd`: Help cache. On macOS 13.3.1 it held Cache.db, HelpCache.plist, HSTS.plist and an index.spotlightV3 folder. ([source](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/))
- `~/Library/Caches/com.apple.helpd/Generated`: Help indexes, in folders named by Help book and app version. ([source](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/))

## launchd jobs

- `com.apple.helpd` (agent): `/System/Library/LaunchAgents/com.apple.helpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How help works and how it doesn't](https://eclecticlight.co/2023/05/11/how-help-works-and-how-it-doesnt/) (The Eclectic Light Company, 2023-05-11): Follows a Help book from install to display and explains why help fails for new or updated apps.
2. [How High Sierra has changed Help](https://eclecticlight.co/2018/04/17/how-high-sierra-has-changed-help/) (The Eclectic Light Company, 2018-04-17): Compares helpd in Sierra and High Sierra, with log entries and cache contents.
3. [A brief history of help](https://eclecticlight.co/2025/01/18/a-brief-history-of-help/) (The Eclectic Light Company, 2025-01-18): Traces the history of Mac help up to the Tips app in Sequoia.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss helpd

Seen it use too much CPU, or know what is missing here? [Open an issue about helpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=helpd%3A%20&process=helpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22helpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/helpd.md)
