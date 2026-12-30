---
name: "ScreenshotControls"
summary: "Extension in Apple's Screenshot app that probably supplies the Screenshot buttons for Control Center or the menu bar."
summary_basis: inferred
path: "/System/Applications/Utilities/Screenshot.app/Contents/PlugIns/ScreenshotControls.appex/Contents/MacOS/ScreenshotControls"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ScreenshotControls

Extension in Apple's Screenshot app that probably supplies the Screenshot buttons for Control Center or the menu bar.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Screenshot app, Control Center, Menu bar controls |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about ScreenshotControls](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenshotControls%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenshotControls%3A%20&process=ScreenshotControls) |

## What it does

It is not a launchd job; it links WidgetKit, SwiftUI and AppIntents, which fits an extension that provides controls. It is sandboxed, holds a private Apple entitlement for screen capture, and no Apple page or article naming it was found.

**History.** A MacMost tutorial from October 2025 shows Screenshot controls in Control Center on macOS Tahoe, but no source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.controls.screenshot"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Utilities/Screenshot.app/Contents/PlugIns/ScreenshotControls.appex/Contents/MacOS/ScreenshotControls`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Screenshot, Custom Capture and Custom Recording buttons would probably stop working. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.screencapture.allow`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [10 Tips To Customize Control Center On Your Mac](https://macmost.com/10-tips-to-customize-control-center-on-your-mac.html) (MacMost, 2025-10-15): Shows how to add Screenshot buttons and set their capture area, destination, timer and pointer. Does not name the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ScreenshotControls

Seen it use too much CPU, or know what is missing here? [Open an issue about ScreenshotControls](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ScreenshotControls%3A%20&process=ScreenshotControls) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ScreenshotControls%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screenshotcontrols.md)
