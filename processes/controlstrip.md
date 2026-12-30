---
name: "ControlStrip"
summary: "ControlStrip provides the default system controls on the Touch Bar, above the keyboard on some MacBook Pro models."
summary_basis: documented
path: "/System/Library/CoreServices/ControlStrip.app/Contents/MacOS/ControlStrip"
kind: agent
launchd_labels: ["com.apple.controlstrip"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ControlStrip

ControlStrip provides the default system controls on the Touch Bar, above the keyboard on some MacBook Pro models.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Touch Bar, Control Strip, System Settings \> Keyboard \> Touch Bar Settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ControlStrip](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlStrip%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlStrip%3A%20&process=ControlStrip) |

## What it does

It is a CoreServices app that launchd runs as an agent for the logged-in user, and it links Apple frameworks for audio, display brightness and Siri. TouchBarServer is a separate process, and Touch Bar repair guides often restart both.

**History.** Its man page in macOS 27.3 is dated June 1, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.controlstrip"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ControlStrip.app/Contents/MacOS/ControlStrip`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The default Touch Bar controls would probably be missing or stop responding. (inferred)

**Supported way to turn it off.** System Settings \> Keyboard \> Touch Bar Settings \> turn off Show Control Strip. This hides the strip. Apple does not say that it stops the process.

## What you can do

- If the Touch Bar freezes or ignores taps, run "sudo pkill TouchBarServer" and then "sudo killall ControlStrip" in Terminal. Both processes restart. **Risk:** Tested by the author only on macOS Catalina, with no guarantee for other versions. Needs an administrator password. ([reported](https://9to5mac.com/2020/01/20/mac-how-to-fix-and-restart-the-touch-bar/))
- If buttons are missing or wrong, click Customize Control Strip in System Settings \> Keyboard \> Touch Bar Settings and drag the buttons you want onto the strip. **Risk:** Changes your button layout. ([documented](https://support.apple.com/guide/mac-help/mchl5a63b060))

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.
- **Mach services:** `com.apple.controlstrip`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.DFRSystemExtra`, `com.apple.private.controlstrip`, `com.apple.private.notificationcenter.menu`, `com.apple.private.screencapture.allow`, `com.apple.private.system-banner-client`, `com.apple.private.touchbar.user-device`

</details>

## Files

- `~/Library/Preferences/com.apple.controlstrip.plist`: Holds the button layout. Admins report two lists in it, FullCustomized and MiniCustomized. ([source](https://community.jamf.com/general-discussions-2/adding-screen-lock-shortcut-to-touchbar-18224))

## launchd jobs

- `com.apple.controlstrip` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.controlstrip.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Adding screen lock shortcut to touchbar](https://community.jamf.com/general-discussions-2/adding-screen-lock-shortcut-to-touchbar-18224) (Jamf Nation, 2019-08-22): Admins share a script that sets the buttons, after a simpler command removed the others.
2. [macbook-fix-touchbar](https://github.com/miquels/macbook-fix-touchbar) (GitHub): Describes Touch Bar hangs ending in a watchdog reboot, and a script that restarts both processes when idle.
3. [Mac: How to fix and restart the Touch Bar](https://9to5mac.com/2020/01/20/mac-how-to-fix-and-restart-the-touch-bar/) (9to5Mac, 2020-01-20): Shows how to restart the Touch Bar processes from Terminal, tested only on Catalina.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss ControlStrip

Seen it use too much CPU, or know what is missing here? [Open an issue about ControlStrip](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlStrip%3A%20&process=ControlStrip) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlStrip%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/controlstrip.md)
