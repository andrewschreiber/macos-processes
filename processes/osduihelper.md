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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/osduihelper)

## Is OSDUIHelper a virus?

The genuine OSDUIHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.OSDUIHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/OSDUIHelper.app/Contents/MacOS/OSDUIHelper`.

## Can I disable OSDUIHelper?

- On macOS 15 and earlier, the built-in volume and brightness overlays do not appear. A developer killed it to show his own overlays. ([developer.apple.com](https://developer.apple.com/forums/thread/804054), reported)
- Third-party tools that use this helper probably cannot show the square overlay. ([github.com](https://github.com/eamq/mac-hardware-volume-control/blob/main/README.md), inferred)

## What does OSDUIHelper do?

Part of Apple's OSDFramework, it is a launchd agent for the logged-in user, reached through the Mach service com.apple.OSDUIHelper, and its man page says not to run it directly. It still ships in macOS 27.3, and one open source volume tool, whose author lists macOS 27 as tested, says it uses this helper to show the older square overlay.

**Starts.** On demand.

**Connected with.** Volume overlay, Display brightness overlay.

**History.** The man page is dated November 2, 2016. In October 2025 a developer reported that the process no longer ran on macOS 26 after the overlay redesign.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.OSDUIHelper`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.security.app-sandbox`

</details>

## launchd jobs

- `com.apple.OSDUIHelper` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.OSDUIHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [What is the new name of the OSDUIHelper process on macOS Tahoe?](https://developer.apple.com/forums/thread/804054) (Apple Developer Forums, 2025-10): An Apple engineer explains why apps should not kill this process or rely on its name or behavior.
2. [How to hide or replace the volume and brightness pop-up on a Mac (2026)](https://egemertbalcik.com/notes/replace-volume-brightness-hud-mac/) (egemertbalcik.com, 2026-11-03): Compares replacement overlay apps and explains why pausing this helper no longer hides the macOS 26 pop-up.
3. [mac-hardware-volume-control README](https://github.com/eamq/mac-hardware-volume-control/blob/main/README.md) (GitHub): Describes how a tool uses this helper on recent macOS, and why it cannot show the newer banner.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about OSDUIHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=OSDUIHelper%3A%20&process=OSDUIHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22OSDUIHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
