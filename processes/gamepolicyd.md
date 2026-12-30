---
name: "gamepolicyd"
summary: "Runs Game Mode, watching for running games and giving them priority over background work for system resources."
summary_basis: documented
path: "/usr/libexec/gamepolicyd"
kind: daemon
launchd_labels: ["com.apple.gamepolicyd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gamepolicyd

Runs Game Mode, watching for running games and giving them priority over background work for system resources.

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/gamepolicyd)

## Why is gamepolicyd using so much CPU?

- A game enters full screen, turning Game Mode on, or quits, turning it off. ([support.apple.com](https://support.apple.com/105118), documented)
- An app that declares itself a game in its Info.plist comes to the front, even if it is only a tool (logged on macOS 27.2). ([github.com](https://github.com/seedds/nxnative/issues/4227), reported)

**Normal or not?** Log lines such as \\"Game mode enabled.\\" when a game goes full screen are normal. Game Mode should end when the game leaves full screen or quits. One report also shows a \\"paused\\" status while the game was not frontmost.

## What you can do

- To turn Game Mode off for one game on macOS 26 or later, press Command-Esc in full screen, click Settings in Game Overlay, then Game Mode. **Risk:** The game loses CPU and GPU priority and lower Bluetooth latency until you turn Game Mode on again. ([support.apple.com](https://support.apple.com/105118), documented)
- If your own app is wrongly treated as a game, set a non-game LSApplicationCategoryType and set LSSupportsGameMode to false in its Info.plist. **Risk:** The app loses Game Mode. The reporter notes that a Mac may remember the earlier label, so Game Mode may need to be turned off once for the app. ([github.com](https://github.com/seedds/nxnative/issues/4227), reported)

## Is gamepolicyd a virus?

The genuine gamepolicyd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.gamepolicyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gamepolicyd`.

## Can I disable gamepolicyd?

- Game Mode would probably not turn on, so games would lack CPU and GPU priority and lower Bluetooth latency for controllers and AirPods. (inferred)

**Supported way to turn it off.** Per game, only in full screen. macOS 26 or later: Command-Esc, Settings in Game Overlay, Game Mode. macOS 14 and 15: Game menu in the menu bar, Turn Game Mode Off.

**`launchctl disable`** (`com.apple.gamepolicyd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does gamepolicyd do?

This launchd daemon runs as root, should not be launched manually according to its man page, and is assisted by GamePolicyAgent, which manages the user interface parts. A 2023 log analysis on macOS Sonoma found that it works with RunningBoard, which marks some services as critical to Game Mode and holds back others, and 2026 log excerpts show it labeling an app as a game from the category or LSSupportsGameMode key in its Info.plist.

**Starts.** On demand.

**Connected with.** Game Mode, Game Overlay, Full-screen games.

**History.** First appeared in macOS 14.0, according to its man page. Game Mode requires Apple silicon and macOS Sonoma 14 or later.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0.11 s in 30 minutes, 1.16 s in the first hour after startup |
| Wakeups, idle desktop | 266 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.9 to 3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 12, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.gamepolicyd.app`, `com.apple.gamepolicyd.app.privileged`, `com.apple.gamepolicyd.mobile-asset`, `com.apple.gamepolicyd.tool`, `com.apple.gamepolicyd.tool.privileged`.

<details><summary>All 12 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.gamingsessionservice`

**Other**

- `application-identifier`
- `com.apple.GamePolicyAgent.daemon.xpc`
- `com.apple.application-identifier`
- `com.apple.modelmanager.assertion`
- `com.apple.private.SkyLight.event.monitor`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.clpc.policy`
- `com.apple.private.launchservices.allowedtosetrunningboarddomain`
- `com.apple.private.runningboard.roles`
- `com.apple.private.set-game-mode`
- `com.apple.runningboard.process-state`

</details>

## launchd jobs

- `com.apple.gamepolicyd` (daemon): `/System/Library/LaunchDaemons/com.apple.gamepolicyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [gui/mac: Game Mode on the GUI makes other apps' audio crackle while it is frontmost](https://github.com/seedds/nxnative/issues/4227) (GitHub, 2026-12-19): Traces crackling Chrome audio to an app wrongly labeled as a game, with logs and the developer's fix.
2. [What does Game Mode do?](https://eclecticlight.co/2023/10/17/what-does-game-mode-do/) (The Eclectic Light Company, 2023-10-17): Follows Game Mode through the log and measures CPU core and GPU use with it on and off.
3. [TASK: Game Mode on from the macOS bundle at full screen, shown on an unlocked screen](https://github.com/BeauBender/quake2/issues/1181) (GitHub, 2026-12-11): Logs show Game Mode paused behind a locked screen and on after unlocking.
4. [Use Game Mode](https://support.apple.com/105118) (Apple Support, 2026-09-14): Apple's requirements and steps to turn Game Mode on or off in each macOS version.
5. [Gamely-app README](https://github.com/rocavence/Gamely-app/blob/main/README.en.md) (GitHub): Explains detecting Game Mode changes from the unified log.

## What is missing

What it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about gamepolicyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamepolicyd%3A%20&process=gamepolicyd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamepolicyd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
