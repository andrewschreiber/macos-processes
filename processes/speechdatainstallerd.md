---
name: "SpeechDataInstallerd"
summary: "Downloads speech assets, such as system voices, and removes voices no longer needed."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SpeechObjects.framework/Versions/A/SpeechDataInstallerd.app/Contents/MacOS/SpeechDataInstallerd"
kind: agent
launchd_labels: ["com.apple.speech.speechdatainstallerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SpeechDataInstallerd

Downloads speech assets, such as system voices, and removes voices no longer needed.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On a schedule |
| Connected with | System voices in Accessibility settings, Dictation settings, Speech Downloader prompts |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about SpeechDataInstallerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpeechDataInstallerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpeechDataInstallerd%3A%20&process=SpeechDataInstallerd) |

## What it does

A launchd agent for the logged-in user, it queues download requests and passes them on one at a time. This lets the Speech and Dictation settings show progress and error alerts.

**History.** Its man page is dated April 1, 2017; no source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.SpeechDataInstallerd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SpeechObjects.framework/Versions/A/SpeechDataInstallerd.app/Contents/MacOS/SpeechDataInstallerd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Speech asset downloads that use its queue would probably fail or not start, and settings could not show their progress. (inferred)
- Voices marked as no longer needed would probably not be removed weekly and could stay on disk. (inferred)

## Why it gets busy

- A speech asset is downloading. ([documented](https://keith.github.io/xcode-man-pages/SpeechDataInstallerd.8.html))
- The weekly run removes purged assets, such as voices a client marked as no longer needed. ([documented](https://keith.github.io/xcode-man-pages/SpeechDataInstallerd.8.html))

**Normal or not?** The man page says it normally runs only while speech assets download, plus once a week to remove purged ones. Activity at other times does not match that, but does not prove a problem.

## What you can do

- If "Speech Downloader is trying to modify your system settings" keeps appearing on an older macOS, uncheck voices set to upgrade to enhanced quality in Accessibility \> Speech \> System Voice \> Customize. **Risk:** Those voices stay at standard quality. Newer macOS menus differ, and the prompt did not stop for everyone. ([reported](https://web.archive.org/web/20261118031823/https://discussions.apple.com/thread/250057484), not rechecked)
- To remove a downloaded voice in macOS 27, open System Settings \> Accessibility \> Read & Speak. Click the Info button next to System voice, click the voice name, swipe left on the voice, then click Delete. **Risk:** Voice unavailable until downloaded again. ([documented](https://support.apple.com/guide/mac-help/mchlp2290))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.speech.speechdatainstallerd`.
- **Network:** It requests downloads through Apple's private Software Update interface. Apple says system voices are downloaded from Apple and need an internet connection. No source found names the exact servers.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.admin.writeconfig`, `com.apple.private.speech.synthesis.custom.voices.allow`

</details>

## launchd jobs

- `com.apple.speech.speechdatainstallerd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.speech.speechdatainstallerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [As of 9.30.25 Speech Downloader popups continue](https://web.archive.org/web/20261119082202/https://discussions.apple.com/thread/256152635) (Apple Community, 2025, archived copy): Shows the prompt still being reported on macOS Tahoe 26.0.1.
2. [Speech downloader is trying to modify your system settings](https://web.archive.org/web/20261118031823/https://discussions.apple.com/thread/250057484) (Apple Community, archived copy): Users trace the repeated prompt to this process and share the voice setting that stopped it for some.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss SpeechDataInstallerd

Seen it use too much CPU, or know what is missing here? [Open an issue about SpeechDataInstallerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpeechDataInstallerd%3A%20&process=SpeechDataInstallerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpeechDataInstallerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/speechdatainstallerd.md)
