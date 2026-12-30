---
name: "SystemUIServer"
summary: "Presents status items at the upper right of the menu bar and appears to take part in screenshots."
summary_basis: documented
path: "/System/Library/CoreServices/SystemUIServer.app/Contents/MacOS/SystemUIServer"
kind: agent
launchd_labels: ["com.apple.SystemUIServer.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SystemUIServer

Presents status items at the upper right of the menu bar and appears to take part in screenshots.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/systemuiserver)

## Why it gets busy

- Opening menus, updating status items, or taking a screenshot. ([ribbonmac.com](https://www.ribbonmac.com/guides/systemuiserver-mac), reported)
- Growing memory: a 2015 article names a leak in an app or background process that uses the menu bar as the likely cause. ([eclecticlight.co](https://eclecticlight.co/2015/08/18/qa-no-system-memory/), reported)

**Normal or not?** On one Mac with macOS 27.0.1, it used about 17 seconds of processor time in more than 29 days. Steady CPU use with no menu or screenshot activity would be unusual by that measure.

## What you can do

- If the right side of the menu bar is frozen, run: killall SystemUIServer. launchd restarts it. **Risk:** The menu bar blanks briefly. ([ribbonmac.com](https://www.ribbonmac.com/guides/systemuiserver-mac), reported)
- If a change made with defaults write com.apple.screencapture has no effect, run: killall SystemUIServer. **Risk:** The setting stays until you change it back. ([flaviocopes.com](https://flaviocopes.com/remove-shadow-macos-screenshots), reported)
- If its memory keeps growing, compare in safe mode. If the growth stops there, suspect third-party menu bar software. **Risk:** Some apps will not work until you restart normally, because third-party startup items do not load. ([eclecticlight.co](https://eclecticlight.co/2015/08/18/qa-no-system-memory/), reported)

## Is SystemUIServer a virus?

The genuine SystemUIServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemuiserver"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/SystemUIServer.app/Contents/MacOS/SystemUIServer`.

## Can I disable SystemUIServer?

- Its menu bar status items. (documented)
- Probably parts of the screenshot feature, because its launchd job registers com.apple.systemuiserver.screencapture. (inferred)

## What does SystemUIServer do?

It runs as an agent for the logged-in user, kept alive by launchd, and shares the menu bar with Control Center, which draws some status items on current macOS. Its entitlements include system screen recording without a prompt, which fits the common advice to restart it after changing screenshot settings.

**Starts.** Restarted under conditions.

**Connected with.** Menu bar status items, Screenshots.

**History.** Older macOS versions showed the screen sharing indicator here; a 2026 article reports that Control Center draws it on current Macs. Apple deprecated the media management payload com.apple.systemuiserver as of macOS 11.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.35 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceAppleEvents`, calendars, microphone, reminders, screen recording, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 10, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.SUISMessaging`, `com.apple.dockextra.server`, `com.apple.dockling.server`.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.appkit-status-item-direct-events`
- `com.apple.private.menubar.allow`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.screencapturekit.systemRecording`
- `com.apple.private.siri.invoke`
- `com.apple.private.skylight.statusbar`
- `com.apple.studentd-access`
- `com.apple.visualintelligence.private.visual-action-prediction`
- `com.apple.wifi.bypass-location-services`

</details>

## Files

- `/System/Library/CoreServices/Menu Extras`: Apple's own menu extras, part of the system, not user data. ([source](https://en.wikipedia.org/wiki/Menu_extra))

## Management profile keys

- `com.apple.systemuiserver (MediaManagementAllowedMedia): mount-controls`: Controls volume mounting. Apple lists the payload for macOS 10.7 to 11.0, deprecated as of macOS 11. ([source](https://developer.apple.com/documentation/devicemanagement/mediamanagementallowedmedia.md))
- `com.apple.systemuiserver (MediaManagementAllowedMedia): unmount-controls`: Controls volume unmounting. Same deprecated payload. ([source](https://developer.apple.com/documentation/devicemanagement/mediamanagementallowedmedia.md))
- `com.apple.systemuiserver (MediaManagementAllowedMedia): logout-eject`: Lists volumes to eject at logout. Same deprecated payload. ([source](https://developer.apple.com/documentation/devicemanagement/mediamanagementallowedmedia.md))

## launchd jobs

- `com.apple.SystemUIServer.agent` (agent): `/System/Library/LaunchAgents/com.apple.SystemUIServer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

- MITRE ATT&CK [T1548.006](https://attack.mitre.org/techniques/T1548/006/) (detection source): Unauthorized modification of TCC.db followed by elevated process execution under a trusted parent (e.g., Finder, SystemUIServer) or via launchctl environment override.

## Discussion elsewhere

1. [What Is SystemUIServer on Mac? The Menu Bar Process](https://www.ribbonmac.com/guides/systemuiserver-mac) (ribbonmac.com, 2026-11-29): Measurements from one Mac with macOS 27.0.1, and the split with Control Center. The site sells a window manager.
2. [Q&A: No system memory](https://eclecticlight.co/2015/08/18/qa-no-system-memory/) (eclecticlight.co, 2015-08-18): Explains how leaks in menu bar software can show up as SystemUIServer memory use. Old, but specific.
3. [How to restart and fix frozen top menu bar on Mac](https://www.idownloadblog.com/2015/02/24/restart-frozen-menu-bar-extras-mac/) (idownloadblog.com, 2026-09-10): Shows how to restart a frozen menu bar with Activity Monitor or Terminal.
4. [How to remove the shadow from window screenshots in macOS](https://flaviocopes.com/remove-shadow-macos-screenshots) (flaviocopes.com, 2026-08-07): Explains why a screenshot setting needs this restart, and how to undo the setting.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about SystemUIServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SystemUIServer%3A%20&process=SystemUIServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SystemUIServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
