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

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/dfrhud)

## Why is DFRHUD using so much CPU?

- One user saw high CPU use by DFRHUD and TouchBarServer about 10 minutes after the Mac went idle with an external monitor connected. ([discussions.apple.com](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040), reported, not rechecked)
- Several users saw very high memory use, 4.5 GB in one report; the cause is not known. ([discussions.apple.com](https://web.archive.org/web/20261116221020/https://discussions.apple.com/thread/252448092), reported, not rechecked)

## What you can do

- Turn off Touch Bar zoom in System Settings \> Accessibility \> Zoom. One user with high idle CPU reported the Mac cooling down afterward; another still saw 6 GB of memory in use after turning off Accessibility options. **Risk:** Loses the enlarged Touch Bar view, which people with low vision may need. ([discussions.apple.com](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040), reported, not rechecked)

## Is DFRHUD a virus?

The genuine DFRHUD is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.DFRHUD"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UniversalAccess.framework/Versions/A/Resources/DFRHUD.app/Contents/MacOS/DFRHUD`.

## Can I disable DFRHUD?

- Touch Bar zoom would probably not show its enlarged view. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Zoom \> Touch Bar zoom

## What does DFRHUD do?

An app inside Apple's private UniversalAccess framework, it runs as a launchd agent for the logged-in user (com.apple.accessibility.dfrhud) and holds a private entitlement for the Touch Bar display stream. Apple documents Touch Bar zoom, but no Apple page found names this process.

**Starts.** On demand.

**Connected with.** Touch Bar zoom, Accessibility Zoom settings, Touch Bar on MacBook Pro.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.dfrhud`.

<details><summary>All 2 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.touchbar.display.stream`

</details>

## launchd jobs

- `com.apple.accessibility.dfrhud` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessibility.dfrhud.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [DFRHUD and TouchBarServer high CPU when idle](https://web.archive.org/web/20261116192324/https://discussions.apple.com/thread/251236040) (Apple Community, 2020, archived copy): High idle CPU with an external monitor, and the result of turning off Touch Bar zoom.

## What is missing

How to tell normal work from a problem, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about DFRHUD](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DFRHUD%3A%20&process=DFRHUD) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DFRHUD%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
