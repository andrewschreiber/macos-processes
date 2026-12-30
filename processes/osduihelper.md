---
name: "OSDUIHelper"
summary: "Draws the volume and brightness overlays. On macOS 26 and later, Control Center reportedly draws the usual volume pop-up instead."
summary_basis: documented
path: "/System/Library/CoreServices/OSDUIHelper.app/Contents/MacOS/OSDUIHelper"
kind: agent
launchd_labels: ["com.apple.OSDUIHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# OSDUIHelper

Draws the volume and brightness overlays. On macOS 26 and later, Control Center reportedly draws the usual volume pop-up instead.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Volume overlay, Display brightness overlay |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about OSDUIHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22OSDUIHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=OSDUIHelper%3A%20&process=OSDUIHelper) |

## What it does

Part of Apple's OSDFramework, it is a launchd agent for the logged-in user, reached through the Mach service com.apple.OSDUIHelper, and its man page says not to run it directly. It still ships in macOS 27.3, and one open source volume tool, whose author lists macOS 27 as tested, says it uses this helper to show the older square overlay.

**History.** The man page is dated November 2, 2016. In October 2025 a developer reported that the process no longer ran on macOS 26 after the overlay redesign.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.OSDUIHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/OSDUIHelper.app/Contents/MacOS/OSDUIHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- On macOS 15 and earlier, the built-in volume and brightness overlays do not appear. A developer killed it to show his own overlays. ([reported](https://developer.apple.com/forums/thread/804054))
- Third-party tools that use this helper probably cannot show the square overlay. ([inferred](https://github.com/eamq/mac-hardware-volume-control/blob/main/README.md))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.OSDUIHelper`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.app-sandbox`

</details>

## launchd jobs

- `com.apple.OSDUIHelper` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.OSDUIHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [What is the new name of the OSDUIHelper process on macOS Tahoe?](https://developer.apple.com/forums/thread/804054) (Apple Developer Forums, 2025-10): An Apple engineer explains why apps should not kill this process or rely on its name or behavior.
2. [How to hide or replace the volume and brightness pop-up on a Mac (2026)](https://egemertbalcik.com/notes/replace-volume-brightness-hud-mac/) (egemertbalcik.com, 2026-11-03): Compares replacement overlay apps and explains why pausing this helper no longer hides the macOS 26 pop-up.
3. [mac-hardware-volume-control README](https://github.com/eamq/mac-hardware-volume-control/blob/main/README.md) (GitHub): Describes how a tool uses this helper on recent macOS, and why it cannot show the newer banner.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss OSDUIHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about OSDUIHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=OSDUIHelper%3A%20&process=OSDUIHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22OSDUIHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/osduihelper.md)
