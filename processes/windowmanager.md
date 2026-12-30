---
name: "WindowManager"
summary: "Runs Stage Manager, which centers the current app's windows; its settings also cover window tiling and click wallpaper to show desktop."
summary_basis: reported
path: "/System/Library/CoreServices/WindowManager.app/Contents/MacOS/WindowManager"
kind: agent
launchd_labels: ["com.apple.WindowManager.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WindowManager

Runs Stage Manager, which centers the current app's windows; its settings also cover window tiling and click wallpaper to show desktop.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Stage Manager, Window tiling by dragging to screen edges, Click wallpaper to show desktop, Hiding desktop items and widgets |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WindowManager](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowManager%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowManager%3A%20&process=WindowManager) |

## What it does

This per-user agent, kept alive by launchd, is not WindowServer. Eclectic Light describes Stage Manager as joint work between WindowManagement, Launch Services, SkyLight, RunningBoard and other parts of macOS.

**History.** Stage Manager came with macOS Ventura in 2022, and WindowManager is reported on Ventura 13.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WindowManager"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/WindowManager.app/Contents/MacOS/WindowManager`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.38 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Stage Manager would probably stop working. (inferred)
- Tiling by dragging and click wallpaper to show desktop would probably stop too, because their settings are in this process's preference domain. (inferred)

**Supported way to turn it off.** System Settings \> Desktop & Stage Manager \> Stage Manager (off), or the same switch in Control Center. Window tiling stays on.

## Why it gets busy

- A very large number of desktops (Spaces). One user on macOS 13.3.1 saw over 100% CPU after the screen saver, then found more than 950 desktops they had not created. ([reported](https://web.archive.org/web/20261116233839/https://discussions.apple.com/thread/254842729), not rechecked)
- Dragging windows, which raised CPU use for the same user. ([reported](https://web.archive.org/web/20261116233839/https://discussions.apple.com/thread/254842729), not rechecked)

## What you can do

- Open Mission Control, count the desktops and close those you did not create. This solved high CPU use for one user on macOS 13.3.1. **Risk:** Windows on a closed desktop move to another. ([reported](https://web.archive.org/web/20261116233839/https://discussions.apple.com/thread/254842729), not rechecked)
- If Stage Manager stalls after you minimize a Help window, turn it off, close the Help window, then turn it on. Reported for macOS 13.1 and 13.2 on Apple silicon. **Risk:** Windows are rearranged while it is off. ([reported](https://eclecticlight.co/2023/01/25/curious-bugs-in-help-viewer-and-stage-manager/))
- If windows resize when dragged, turn off the options for dragging windows to screen edges and to the menu bar in System Settings \> Desktop & Dock. **Risk:** No tiling by dragging there. ([reported](https://tidbits.com/2024/11/08/how-to-tame-sequoias-window-tiling/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, keyboard and mouse events, sending keyboard and mouse events, screen recording, all files (Full Disk Access).
- **Entitlements:** 17, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.windowmanager.dragserver`, `com.apple.windowmanager.external`, `com.apple.windowmanager.server`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`

**Other:** `com.apple.chrono.controls`, `com.apple.private.SkyLight.event-capture.direct-touch`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.SkyLight.systemgestures`, `com.apple.private.appleevents.allowedtosend`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.writer`, `com.apple.private.dock.spaces`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.skylight.capturegroupmodifier`, `com.apple.private.skylight.event-tap.direct-touch`, `com.apple.private.skylight.windowmanager`, `com.apple.private.wallpaper`, `com.apple.runningboard.assertions.frontboard`, `com.apple.runningboard.windowmanager`

</details>

## launchd jobs

- `com.apple.WindowManager.agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.WindowManager.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Curious bugs in Help Viewer and Stage Manager](https://eclecticlight.co/2023/01/25/curious-bugs-in-help-viewer-and-stage-manager/) (The Eclectic Light Company, 2023-01-25): Traces a Stage Manager stall in the log and gives a workaround.
2. [Managing the Click wallpaper to reveal desktop setting in macOS Sonoma](https://derflounder.wordpress.com/2023/09/26/managing-the-click-wallpaper-to-reveal-desktop-setting-in-macos-sonoma/) (Der Flounder, 2023-09-26): For admins: the com.apple.WindowManager preference key, its true and false values, and an enforcing profile.
3. [How Stage Manager works in the log](https://eclecticlight.co/2023/01/19/how-stage-manager-works-in-the-log/) (The Eclectic Light Company, 2023-01-19): Shows which log subsystems to watch and how they interact when windows change.
4. [WindowManager Eating up Vast CPU Resources](https://web.archive.org/web/20261116233839/https://discussions.apple.com/thread/254842729) (Apple Community, 2023, archived copy): A user traces high CPU use to hundreds of unwanted desktops.
5. [nix-darwin: WindowManager.nix](https://github.com/nix-darwin/nix-darwin/blob/ae70586711ad0be3f5a17b542809c9bc190f207a/modules/system/defaults/WindowManager.nix) (GitHub): Lists 12 preference keys for Stage Manager, tiling, desktop icons and widgets.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss WindowManager

Seen it use too much CPU, or know what is missing here? [Open an issue about WindowManager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WindowManager%3A%20&process=WindowManager) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WindowManager%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/windowmanager.md)
