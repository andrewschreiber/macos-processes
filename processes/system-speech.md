---
name: "System Speech"
summary: "Speaks the time at set intervals and reads selected text when you press the speaking keyboard shortcut."
summary_basis: documented
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/SpeechSynthesis.framework/Versions/A/System Speech.app/Contents/MacOS/System Speech"
kind: agent
launchd_labels: ["com.apple.speech.synthesisserver"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# System Speech

Speaks the time at set intervals and reads selected text when you press the speaking keyboard shortcut.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Announce the time (menu bar clock), Speak selection (Accessibility, Read & Speak) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about System Speech](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22System%20Speech%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=System%20Speech%3A%20&process=System%20Speech) |

## What it does

Its signing identifier is com.apple.speech.synthesis.SpeechSynthesisServer. In macOS 27.3 it is a launchd agent that runs as the logged-in user and registers two Mach services, one for time announcements and one named ScreenReaderPort.

**History.** macOS Mojave had a manual page for it as SpeechSynthesisServer, dated July 13, 2017; macOS 27.3 has none, and the app and executable are named System Speech.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.synthesis.SpeechSynthesisServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/SpeechSynthesis.framework/Versions/A/System Speech.app/Contents/MacOS/System Speech`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Time announcements probably stop. ([inferred](https://www.unix.com/man-page/mojave/8/speechsynthesisserver/))
- The shortcut that reads selected text probably stops working. ([inferred](https://www.unix.com/man-page/mojave/8/speechsynthesisserver/))

**Supported way to turn it off.** System Settings \> Menu Bar \> Clock Options \> Announce the time, and System Settings \> Accessibility \> Read & Speak \> Speak selection.

## Why it gets busy

**Normal or not?** Apple's Mojave-era manual page says it runs only while the speaking hotkey or time announcements are turned on, which has not been confirmed for macOS 27.

## What you can do

- If you do not want spoken time, turn off Announce the time in System Settings, Menu Bar, Clock Options. **Risk:** No spoken time on the hour, half hour or quarter hour. ([documented](https://support.apple.com/guide/mac-help/mchlb3236e90))
- If you do not use the speaking shortcut, turn off Speak selection in System Settings, Accessibility, Read & Speak. **Risk:** The shortcut stops reading selected text. Do not change this on a Mac whose user relies on it for accessibility. ([documented](https://support.apple.com/guide/mac-help/spch638/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control.
- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.speech.synthesis.ScreenReaderPort`, `com.apple.speech.synthesis.TimeAnnouncementsPort`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.coreservices.canaccessanysharedfilelist`, `com.apple.private.speech.synthesis.custom.voices.allow`, `com.apple.security.temporary-exception.audio-unit-host`

</details>

## launchd jobs

- `com.apple.speech.synthesisserver` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.speech.synthesisserver.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [speechsynthesisserver(8) mojave man page](https://www.unix.com/man-page/mojave/8/speechsynthesisserver/) (unix.com, 2017-07-13): Copy of Apple's manual page, which says which features start the process.

## Not known yet

- Result of removing it
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss System Speech

Seen it use too much CPU, or know what is missing here? [Open an issue about System Speech](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=System%20Speech%3A%20&process=System%20Speech) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22System%20Speech%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/system-speech.md)
