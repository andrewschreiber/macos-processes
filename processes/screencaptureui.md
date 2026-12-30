---
name: "screencaptureui"
summary: "Daemon that, per Apple's manual page, presents the UI for screencapture, the Mac's built-in screenshots and screen recordings."
summary_basis: documented
path: "/System/Library/CoreServices/screencaptureui.app/Contents/MacOS/screencaptureui"
kind: agent
launchd_labels: ["com.apple.screencaptureui.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# screencaptureui

Daemon that, per Apple's manual page, presents the UI for screencapture, the Mac's built-in screenshots and screen recordings.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Screenshot toolbar (Shift-Command-5), Floating screenshot thumbnail, Built-in screen recording, Markup of new screenshots |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about screencaptureui](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22screencaptureui%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=screencaptureui%3A%20&process=screencaptureui) |

## What it does

It runs as a launchd agent for the logged-in user; Apple's manual page says it has no options and users should not run it manually. One published guide says it draws the screenshot toolbar and thumbnail, and it links Apple's MarkupUI and AVKit frameworks, probably for editing and playing captures.

**History.** Its manual page is dated July 4, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.screencaptureui"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/screencaptureui.app/Contents/MacOS/screencaptureui`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The screenshot toolbar and floating thumbnail probably do not appear. (inferred)

**Supported way to turn it off.** Press Shift-Command-5, click Options, and deselect Show Floating Thumbnail. This turns off only the thumbnail, not screenshots or the process.

## What you can do

- If the screenshot toolbar or thumbnail is frozen, select screencaptureui in Activity Monitor, click the Stop button, then click Quit. **Risk:** The file is saved only when the thumbnail disappears, so a capture still shown as a thumbnail may be lost. ([reported](https://macepic.com/blog/screenshot-not-working-mac))
- If screenshots stopped saving after upgrading to macOS Tahoe, check whether type in com.apple.screencapture is pdf, and change it to png. **Risk:** New screenshots are saved as PNG, not PDF. Reported by one Mac admin. ([reported](https://community.jamf.com/general-discussions-2/screenshot-bug-in-macos-tahoe-57450))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, camera, microphone.
- **Entitlements:** 24, among them private user data (2), credentials and keys (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.screencaptureui`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.private.network.system-token-fetch`, `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.generativeexperiences.ExternalProviderService`, `com.apple.generativeexperiences.agentMediaStore`, `com.apple.private.DFRSystemAppModal`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.appstored`, `com.apple.private.feedback.drafting`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.menubar.allow`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.windowmanager`, `com.apple.security.application-groups`, `com.apple.security.device.camera`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.visualintelligence.private.visual-action-prediction`

</details>

## Files

- `~/Desktop`: Default save location for screenshots; the Screenshot app's Options menu can change it. ([source](https://support.apple.com/en-us/102646))

## Management profile keys

- `allowScreenShot (com.apple.applicationaccess)`: If false, disables saving screenshots and capturing screen recordings, and stops the Classroom app from observing remote screens. Available from macOS 10.14.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.screencaptureui.agent` (agent): `/System/Library/LaunchAgents/com.apple.screencaptureui.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ShotPin: keep macOS screenshots pinned in the corner](https://github.com/DeweyMarco/shotpin) (GitHub): Undocumented preference that keeps the native thumbnail on screen longer, reported as verified on macOS 26.6.
2. [Mac screenshot floating thumbnail pro tip](https://cloudy.dev/code/mac-screenshot-floating-thumbnail-pro-tip/) (Tim's Tech Thoughts, 2023-01-25): Tip on making the thumbnail stay for 30 seconds instead of 5.
3. [macos-screencapture-fix](https://github.com/churris-x/macos-screencapture-fix) (GitHub): Workaround for a thumbnail setting that keeps turning itself back on; names this agent as a possible cause to test.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss screencaptureui

Seen it use too much CPU, or know what is missing here? [Open an issue about screencaptureui](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=screencaptureui%3A%20&process=screencaptureui) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22screencaptureui%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/screencaptureui.md)
