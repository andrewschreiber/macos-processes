---
name: "NowPlayingTouchUI"
summary: "Shows the Touch Bar media control button when a media app is open, per a GitHub project; apparently undocumented by Apple."
summary_basis: reported
path: "/System/Library/CoreServices/NowPlayingTouchUI.app/Contents/MacOS/NowPlayingTouchUI"
kind: agent
launchd_labels: ["com.apple.nowplayingtouchui"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NowPlayingTouchUI

Shows the Touch Bar media control button when a media app is open, per a GitHub project; apparently undocumented by Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Touch Bar, Now Playing media controls |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about NowPlayingTouchUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NowPlayingTouchUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NowPlayingTouchUI%3A%20&process=NowPlayingTouchUI) |

## What it does

A per-user launchd agent that launchd keeps alive, it has entitlements to read what is now playing and send media commands. It links Apple's private MediaRemote framework and DFRFoundation and holds the private DFRSystemExtra entitlement, which fits the reported role but does not prove it.

**History.** An Apple Community user reported launchd messages about it after upgrading to macOS Sierra, so it dates back at least that far.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.NowPlayingTouchUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/NowPlayingTouchUI.app/Contents/MacOS/NowPlayingTouchUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Touch Bar media control button may not appear when a media app is open. ([reported](https://github.com/jatinbansal1998/MacBook-Pro-TouchBar-Media-Controls))

## Why it gets busy

- One Apple Community user reported constant use of 2 to 3 GB of memory on an M1 Mac with macOS Sonoma 14.7.2; no confirmed cause was found. ([reported](https://web.archive.org/web/20261120102757/https://discussions.apple.com/thread/256147445), not rechecked)

## What you can do

- If the Touch Bar media button is missing, open NowPlayingTouchUI, quitting it first if it is running. A GitHub project from about 2018 automates this. **Risk:** The button may be missing until the process runs again; not confirmed on current macOS. ([reported](https://github.com/jatinbansal1998/MacBook-Pro-TouchBar-Media-Controls))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.mediaremote.now-playing-read-access`, `com.apple.mediaremote.send-commands`, `com.apple.private.DFRSystemExtra`

</details>

## launchd jobs

- `com.apple.nowplayingtouchui` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.NowPlayingTouchUI.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [MacBook-Pro-TouchBar-Media-Controls](https://github.com/jatinbansal1998/MacBook-Pro-TouchBar-Media-Controls) (GitHub): Ties the missing button to this process and offers small apps that start or quit it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss NowPlayingTouchUI

Seen it use too much CPU, or know what is missing here? [Open an issue about NowPlayingTouchUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NowPlayingTouchUI%3A%20&process=NowPlayingTouchUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NowPlayingTouchUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nowplayingtouchui.md)
