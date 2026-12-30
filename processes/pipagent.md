---
name: "PIPAgent"
summary: "Provides picture in picture: the small floating video window that stays on top while you use other apps."
summary_basis: documented
path: "/System/Library/CoreServices/PIPAgent.app/Contents/MacOS/PIPAgent"
kind: agent
launchd_labels: ["com.apple.PIPAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PIPAgent

Provides picture in picture: the small floating video window that stays on top while you use other apps.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Picture in Picture in Safari, Picture in Picture in other video apps that use the system feature |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about PIPAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PIPAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PIPAgent%3A%20&process=PIPAgent) |

## What it does

launchd runs it as an agent for the logged-in user, and one developer who examined it reports that it owns the floating window, not the app playing the video. Apple's man page says it has no options and that users should not run it manually.

**History.** The man page, in a public copy of the macOS Mojave set, is dated July 4, 2018, which does not show when the process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PIPAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PIPAgent.app/Contents/MacOS/PIPAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Picture in Picture does not start in an app that cannot reach the agent; in one logged case, no PIPAgent process ran. ([reported](https://github.com/starl3xx/sweeter/pull/144))

## What you can do

- If an empty Picture in Picture window stays on screen, quit the app that opened it. Infuse users on macOS 26 report that only this cleared it. **Risk:** Playback stops, unsaved work in that app can be lost, and the window can come back. ([reported](https://community.firecore.com/t/macos-26-picture-in-picture-windows-stays-on/57581.md))
- If the stuck window comes from Infuse, update to version 8.4.2 or later. Its release notes list Picture in Picture fixes and improvements for macOS 26.4. **Risk:** Low; only helps with Infuse. ([reported](https://community.firecore.com/t/macos-26-picture-in-picture-windows-stays-on/57581.md?page=2))
- For developers: if PIPAgent crashes when the window closes, clear pictureInPictureActive in willStop and keep didStop as a fallback. One project then saw no crashes in 14 runs. **Risk:** Needs a code change and testing; avoids the trigger but does not repair the PIPAgent bug. ([reported](https://github.com/superuser404notfound/AetherEngine/issues/1201))
- For developers: if Picture in Picture never opens in a sandboxed app, check whether the sandbox blocks com.apple.PIPAgent. One project fixed this with a mach-lookup exception entitlement for that service. **Risk:** Widens the app's sandbox; App Review may refuse a temporary exception. ([reported](https://github.com/czubaker/Specto/pull/91))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.PIPAgent`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.notificationcenter.pip`

</details>

## launchd jobs

- `com.apple.PIPAgent` (agent): `/System/Library/LaunchAgents/com.apple.PIPAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS: clearing pictureInPictureActive in didStop crashes PIPAgent on the software route](https://github.com/superuser404notfound/AetherEngine/issues/1201) (GitHub, 2026-12-05): Crash stack, trigger and tested workaround for the abort on window close on macOS 27.0.
2. [PiP: let the app reach macOS's PiP agent](https://github.com/starl3xx/sweeter/pull/144) (GitHub, 2026-10-15): Logs and a sandbox check showing why a sandboxed app can be refused access.
3. [Mac: the system's Picture in Picture, and a pinned pop-out on every desktop](https://github.com/czubaker/Specto/pull/91) (GitHub, 2026-12-17): A second project with the same sandbox block, and the entitlement that fixed it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss PIPAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about PIPAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PIPAgent%3A%20&process=PIPAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PIPAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pipagent.md)
