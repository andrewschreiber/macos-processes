---
name: "launchservicesd"
summary: "Tracks running applications and coordinates information about them for the rest of macOS."
summary_basis: documented
path: "/System/Library/CoreServices/launchservicesd"
kind: daemon
launchd_labels: ["com.apple.coreservices.launchservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# launchservicesd

Tracks running applications and coordinates information about them for the rest of macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Finder, Dock, App switcher (Command-Tab), Opening and switching apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about launchservicesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22launchservicesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=launchservicesd%3A%20&process=launchservicesd) |

## What it does

This launchd daemon runs as root, starts at load, and is one of two LaunchServices daemons, along with lsd. The lsappinfo command queries its state, such as the front app, and its entitlements tie it to RunningBoard, which manages process states and assertions.

**History.** Its man page says it was introduced in OS X 10.9.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.launchservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/launchservicesd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.63 s in the first hour after startup |
| Wakeups, idle desktop | 9 in 30 minutes |
| Memory, login screen | 2.6 to 2.7 MB (4 runs) |
| CPU time, minimal VM image | 0.77 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Finder, Dock and Command-Tab hang when it crashes, because they hold connections to it. ([reported](https://developer.apple.com/forums/thread/838403), not rechecked)
- An app that cannot reach LaunchServices can abort at startup, as reproduced with Electron 43.1.0 on macOS 26.6 in a sandbox that blocked it. ([reported](https://github.com/electron/electron/issues/52815))

## Why it gets busy

- A known bug grows its memory over long uptimes: one user on macOS 15.7.7 saw about 2 GB after 9 days and 4 GB after 20. An Apple engineer confirmed it in July 2026 and said it can still occur in newer versions. ([documented](https://developer.apple.com/forums/thread/838403), not rechecked)
- Bursts of failed process lookups with a session mismatch. The same user logged about 55,000 in one hour; the original trigger is not known. ([reported](https://developer.apple.com/forums/thread/838403), not rechecked)
- An app that starts helper processes in a fast loop. In one report on macOS 26.5, launchservicesd hit its 512 dispatch thread limit before a WindowServer watchdog panic. ([reported](https://github.com/openai/codex/issues/38760))
- A backlog of undelivered notifications to background extensions, such as widgets. One user on macOS 27.0.1 saw about 4,305 MiB, which fell after they were ended. ([reported](https://github.com/Beingpax/VoiceInk/issues/760))

**Normal or not?** One user had 97 MB after 37 days of uptime. The memory bug's reporter saw a few \\"didn't match expected\\" log errors per minute normally, and tens of thousands per hour with the bug. Judge memory by footprint, because RSS omits compressed memory.

## What you can do

- Check for the known bug. Run: log show --predicate 'process == "launchservicesd"' --info --debug --last 1h \| grep -c "didn't match expected". Then run footprint with the process ID. **Risk:** Read-only, but the log search can take a while. ([reported](https://developer.apple.com/forums/thread/838403), not rechecked)
- If the footprint reaches gigabytes, save your work and plan a reboot before the daemon crashes. The reporter found that only a reboot reset the memory. **Risk:** Open apps close, and the growth can come back. ([reported](https://developer.apple.com/forums/thread/838403), not rechecked)
- Look for an app updater stuck for days. Quit that app, update it manually, then restart the Mac. **Risk:** Unsaved work can be lost. The updater link is one user's theory, questioned by the app's developer. ([reported](https://github.com/Beingpax/VoiceInk/issues/760))
- File a Feedback Assistant report citing FB23457397, as Apple's engineer asked for duplicates. **Risk:** A sysdiagnose contains private details. Reporting does not fix the problem by itself. ([documented](https://developer.apple.com/forums/thread/838403), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 7, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreservices.launchservicesd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.kernel.setpriority-darwin-role`

**Other:** `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.private.runningboard.roles`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.runningboard.assertions.launchservices`, `com.apple.runningboard.process-state`

</details>

## launchd jobs

- `com.apple.coreservices.launchservicesd` (daemon): `/System/Library/LaunchDaemons/com.apple.coreservices.launchservicesd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Stuck Sparkle updater causes macOS launchservicesd to leak GBs of memory on long-running sessions](https://github.com/Beingpax/VoiceInk/issues/760) (GitHub, 2026-06-08): Two memory growth cases. A later comment has a detailed heap analysis on macOS 27.0.1.
2. [\[Bug\] Computer Use spawn storm exhausts launchservicesd and triggers WindowServer watchdog kernel panic on macOS 26.5](https://github.com/openai/codex/issues/38760) (GitHub, 2026-08-15): Shows how one app's helper loop can exhaust the daemon, with spin report evidence and app versions.
3. [\[Bug\]: ElectronMain abort()s in \_RegisterApplication when launchservicesd is unreachable (macOS 26)](https://github.com/electron/electron/issues/52815) (GitHub, 2026-08-14): Crash stack and reproduction for developers who run GUI apps in sandboxes.
4. [launchservicesd grows unbounded (CopyProcessByPid session-mismatch spin) on macOS 15.7.x (FB23457397)](https://developer.apple.com/forums/thread/838403) (Apple Developer Forums, 2026): Apple's engineer confirms the memory bug and explains why a fix is hard, with logs and memory maps.
5. [LSAPPINFO(8)](https://keith.github.io/xcode-man-pages/lsappinfo.8.html) (keith.github.io): The lsappinfo man page, with all options.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss launchservicesd

Seen it use too much CPU, or know what is missing here? [Open an issue about launchservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=launchservicesd%3A%20&process=launchservicesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22launchservicesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/launchservicesd.md)
