---
name: "AquaAppearanceHelper"
summary: "Built-in macOS process that probably helps apply the light or dark appearance, known mainly for a false screen recording notice in macOS Sequoia."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SkyLight.framework//Versions/A/Resources/AquaAppearanceHelper.app/Contents/MacOS/AquaAppearanceHelper"
kind: agent
launchd_labels: ["com.apple.AquaAppearanceHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AquaAppearanceHelper

Built-in macOS process that probably helps apply the light or dark appearance, known mainly for a false screen recording notice in macOS Sequoia.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Light and Dark Mode, Screen recording indicator in the menu bar and Control Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AquaAppearanceHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AquaAppearanceHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AquaAppearanceHelper%3A%20&process=AquaAppearanceHelper) |

## What it does

This sandboxed agent in Apple's private SkyLight framework runs as the logged-in user, under the Mach service com.apple.aquaappearancehelper. A private entitlement named for suppressing the ScreenCaptureKit screen indicator suggests that it can capture screen content, and Apple publishes no man page for it.

**History.** Users of macOS Sequoia reported the notices in late 2024. The author of a December 2024 article did not see them on a macOS 15.2 build.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AquaAppearanceHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SkyLight.framework//Versions/A/Resources/AquaAppearanceHelper.app/Contents/MacOS/AquaAppearanceHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

**Normal or not?** On macOS Sequoia, the notice appeared, for example, after wake or a change of appearance mode. One site says Apple Support called it a known bug, not a security breach, but we found no public statement from Apple.

## What you can do

- If the notice appears on an early macOS Sequoia version, install the latest update in System Settings \> General \> Software Update. **Risk:** No confirmed fix version found; the notice may return. ([reported](https://techissuestoday.com/aquaappearancehelper-recording-screen-on-your-mac/))
- If the notice keeps coming back, turn off Night Shift or avoid fullscreen mode in apps such as Chrome. **Risk:** You lose Night Shift or fullscreen video; the source calls these workarounds, not solutions. ([reported](https://techissuestoday.com/aquaappearancehelper-recording-screen-on-your-mac/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.aquaappearancehelper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.skylight.aquaappearancehelper`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.sbpl`

</details>

## launchd jobs

- `com.apple.AquaAppearanceHelper` (agent): `/System/Library/LaunchAgents/com.apple.AquaAppearanceHelper.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AquaAppearanceHelper recording screen on your Mac? Here's what's happening](https://techissuestoday.com/aquaappearancehelper-recording-screen-on-your-mac/) (TechIssuesToday, 2024-12-03): Collects user reports, the answer attributed to Apple Support, and a macOS 15.2 check.
2. [AquaAppearanceHelper is recording the screen?](https://web.archive.org/web/20261116210128/https://discussions.apple.com/thread/255827606) (Apple Community, archived copy): The user thread that other articles cite.
3. ["AquaAppearanceHelper" is recording my screen?!](https://forums.macrumors.com/threads/aquaappearancehelper-is-recording-my-screen.2443598/) (MacRumors Forums): A second user discussion of the notice.
4. [AquaApperanceHelper showing up on iMac control panel when logging in](https://web.archive.org/web/20261118142431/https://discussions.apple.com/thread/255867264) (Apple Community, archived copy): Reports the process appearing at login, not during video playback.
5. [AquaAppearanceHelper is Recording the Screen, What Does It Mean?](https://macreports.com/aquaappearancehelper-is-recording-the-screen-what-does-it-mean/) (macReports, 2024-11-17): Shows where to review screen recording permissions.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss AquaAppearanceHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about AquaAppearanceHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AquaAppearanceHelper%3A%20&process=AquaAppearanceHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AquaAppearanceHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/aquaappearancehelper.md)
