---
name: "DumpGPURestart"
summary: "Probably writes a diagnostic report after macOS resets an unresponsive graphics processor."
summary_basis: inferred
path: "/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/DumpGPURestart"
kind: daemon
launchd_labels: ["com.apple.DumpGPURestart"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DumpGPURestart

Probably writes a diagnostic report after macOS resets an unresponsive graphics processor.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Graphics (GPU), Games and other apps with heavy 3D graphics, Crash and diagnostic reports in Console |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DumpGPURestart](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpGPURestart%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpGPURestart%3A%20&process=DumpGPURestart) |

## What it does

This launchd daemon runs as root, ships inside Apple's OpenGL framework, and links Apple's crash reporting framework and IOKit, which talks to hardware drivers. A 2022 user log shows its messages under com.apple.crashreporter.writereport.gpuRestart, so they are more likely a sign of a graphics reset than its cause.

**History.** User logs show the launchd job by November 2019; its first appearance is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DumpGPURestart"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/DumpGPURestart`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Diagnostic reports about graphics resets would probably be missing. (inferred)

## Why it gets busy

- The graphics processor hangs or resets; World of Warcraft players found this process in logs around screen freezes. ([reported](https://us.forums.blizzard.com/en/wow/t/freezing-of-screen-gpu-crashes-retail-and-classic/615324))

## What you can do

- If the entries appear with freezes in one game, lower its anti-aliasing and texture filtering. One World of Warcraft player had fewer freezes after this, but they did not stop. **Risk:** Lower image quality; does not repair a driver or hardware fault. ([reported](https://us.forums.blizzard.com/en/wow/t/freezing-of-screen-gpu-crashes-retail-and-classic/615324))
- Look in /Library/Logs/DiagnosticReports for files that may have gpuRestart in the name. Compare their times with the freezes, and attach them to a report to Apple or the app's developer. **Risk:** Reading changes nothing, but files can contain details about your Mac; review before sharing. ([inferred](https://developer.apple.com/forums/content/attachment/bc2f9707-df5e-47bf-aa5c-f1b09f60bd2c))

## What it can reach

- **Entitlements:** none.

## Files

- `/Library/Logs/DiagnosticReports/`: A macOS 10.14.6 GPU Reset report lists a gpuRestart tailspin file here but does not name this process, so the link is inferred. ([source](https://developer.apple.com/forums/content/attachment/bc2f9707-df5e-47bf-aa5c-f1b09f60bd2c))

## launchd jobs

- `com.apple.DumpGPURestart` (daemon): `/System/Library/LaunchDaemons/com.apple.DumpGPURestart.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DumpGPURestart error when game freezes/has gfx issues](https://us.forums.blizzard.com/en/wow/t/dumpgpurestart-error-when-game-freezeshas-gfx-issues/1271974) (World of Warcraft Forums, 2022-06-30): The process's log messages during freezes, and players' ideas about VSync and graphics drivers.
2. [Freezing of screen (GPU crashes) retail and classic](https://us.forums.blizzard.com/en/wow/t/freezing-of-screen-gpu-crashes-retail-and-classic/615324) (World of Warcraft Forums, 2020-08-18): Several Macs with AMD graphics, launchd and WindowServer logs, and a partial workaround through game settings.
3. [Diagnosing Apple Log- com.apple.DumpGPURestart](https://forum.derivative.ca/t/diagnosing-apple-log-com-apple-dumpgpurestart/112429) (TouchDesigner forum, 2019-11-11): The same launchd message on a MacBook Pro that froze under heavy graphics work. No confirmed cause.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss DumpGPURestart

Seen it use too much CPU, or know what is missing here? [Open an issue about DumpGPURestart](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpGPURestart%3A%20&process=DumpGPURestart) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpGPURestart%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dumpgpurestart.md)
