---
name: "DFRHUD"
summary: "Accessibility helper that users tie to Touch Bar zoom, which shows an enlarged MacBook Pro Touch Bar on the main screen."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/DFRHUD.app/Contents/MacOS/DFRHUD"
kind: agent
launchd_labels: ["com.apple.accessibility.dfrhud"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DFRHUD

Accessibility helper that users tie to Touch Bar zoom, which shows an enlarged MacBook Pro Touch Bar on the main screen.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Touch Bar zoom, Accessibility Zoom settings, Touch Bar on MacBook Pro |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DFRHUD](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DFRHUD%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DFRHUD%3A%20&process=DFRHUD) |

## What it does

An app inside Apple's private UniversalAccess framework, it runs as a launchd agent for the logged-in user (com.apple.accessibility.dfrhud) and holds a private entitlement for the Touch Bar display stream. Apple documents Touch Bar zoom, but no Apple page found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.DFRHUD"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/DFRHUD.app/Contents/MacOS/DFRHUD`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Touch Bar zoom would probably not show its enlarged view. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Zoom \> Touch Bar zoom

## Why it gets busy

- One user saw high CPU use by DFRHUD and TouchBarServer about 10 minutes after the Mac went idle with an external monitor connected. ([reported](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040), not rechecked)
- Several users saw very high memory use, 4.5 GB in one report; the cause is not known. ([reported](https://web.archive.org/web/20261116221020/https://discussions.apple.com/thread/252448092), not rechecked)

## What you can do

- Turn off Touch Bar zoom in System Settings \> Accessibility \> Zoom. One user with high idle CPU reported the Mac cooling down afterward; another still saw 6 GB of memory in use after turning off Accessibility options. **Risk:** Loses the enlarged Touch Bar view, which people with low vision may need. ([reported](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.dfrhud`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.touchbar.display.stream`

</details>

## launchd jobs

- `com.apple.accessibility.dfrhud` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessibility.dfrhud.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DFRHUD and TouchBarServer high CPU when idle](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040) (Apple Community, 2020, archived copy): High idle CPU with an external monitor, and the result of turning off Touch Bar zoom.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss DFRHUD

Seen it use too much CPU, or know what is missing here? [Open an issue about DFRHUD](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DFRHUD%3A%20&process=DFRHUD) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DFRHUD%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dfrhud.md)
