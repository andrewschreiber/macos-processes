---
name: "corebrightnessd"
summary: "Manages Night Shift and, according to users and developers, also handles display and keyboard brightness."
summary_basis: documented
path: "/usr/libexec/corebrightnessd"
kind: daemon
launchd_labels: ["com.apple.corebrightnessd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corebrightnessd

Manages Night Shift and, according to users and developers, also handles display and keyboard brightness.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Night Shift, Display brightness, Keyboard backlight, True Tone |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about corebrightnessd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corebrightnessd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corebrightnessd%3A%20&process=corebrightnessd) |

## What it does

launchd runs it as root and keeps it alive, and it offers the Mach service com.apple.backlightd. Apple's man page mentions only Night Shift, but its entitlements for SkyLight brightness and display control fit the wider role, and one developer's investigation also ties it to the Touch Bar.

**History.** Night Shift requires macOS Sierra 10.12.4 or later. The man page is dated October 6, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corebrightnessd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corebrightnessd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Night Shift, including its schedule, would probably stop working. (inferred)
- The brightness keys and Control Center brightness control would probably stop working, as one developer names this process as their daemon. ([inferred](https://github.com/adfleshner/mac-glimmer/blob/main/docs/how-it-works.md))

**Supported way to turn it off.** System Settings \> Displays \> Night Shift. This turns off Night Shift only, not the process or its other brightness work.

## Why it gets busy

- A macOS 10.13 High Sierra bug in 2017 apparently caused high CPU use, in cases the article describing it calls rare. ([reported](https://www.sir-apfelot.de/was-ist-corebrightnessd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58689/))
- A third-party app that controls Night Shift may be the cause. ([reported](https://www.sir-apfelot.de/was-ist-corebrightnessd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58689/))

**Normal or not?** Apple says a manual Night Shift change lasts only until sunrise or the next scheduled time.

## What you can do

- If CPU use is high, turn off Night Shift in System Settings \> Displays \> Night Shift and see whether it drops. **Risk:** No warmer screen colors in the evening. ([reported](https://www.sir-apfelot.de/was-ist-corebrightnessd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58689/))
- Quit any third-party app that controls Night Shift, and if the load drops, report the problem to its developer. **Risk:** No display controls from that app while closed. ([reported](https://www.sir-apfelot.de/was-ist-corebrightnessd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58689/))
- If an app cannot change the keyboard light in a bright room, turn off automatic keyboard brightness and retry (seen on a MacBook Air M4 with macOS 26.5). **Risk:** Keyboard light stops adapting to the room until you turn the option back on. ([reported](https://github.com/baditaflorin/aivoicebus/pull/169))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 14, among them private user data (1), credentials and keys (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.backlightd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.hid.manager.user-access-protected`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.hid.client.service-protected`, `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.coreduetd.context`, `com.apple.private.SkyLight.brightnesscontrol`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.applesmc.user-access`, `com.apple.private.biome.read-write`, `com.apple.private.ppm.client`, `com.apple.systemstatus.domains`

</details>

## Files

- `/private/var/root/Library/Preferences/com.apple.CoreBrightness.plist`: Admins report that it stores True Tone, automatic brightness and brightness level, and that edits are unreliable and need a restart. ([source](https://community.jamf.com/general-discussions-2/solved-set-true-tone-auto-brightness-and-brightness-level-display-settings-32080))

## launchd jobs

- `com.apple.corebrightnessd` (daemon): `/System/Library/LaunchDaemons/com.apple.corebrightnessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Make Night Shift follow macOS schedule semantics and release 1.1.14](https://github.com/iTvX/mac-switch/pull/87) (GitHub, 2026-09-27): Explains why manual Night Shift changes revert and how the daemon stores them as temporary overrides.
2. [light: a bright room no longer hides the flash; auto-brightness is switched off for it and put back](https://github.com/baditaflorin/aivoicebus/pull/169) (GitHub, 2026-12-15): Shows with a log message why macOS ignores manual keyboard light changes in a bright room.
3. [Glimmer: how it works](https://github.com/adfleshner/mac-glimmer/blob/main/docs/how-it-works.md) (GitHub): Traces lost brightness control and a dark keyboard to a swapped screen, with macOS Sequoia log lines.
4. [Was ist corebrightnessd und warum läuft dieser Prozess auf meinem Mac?](https://www.sir-apfelot.de/was-ist-corebrightnessd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-58689/) (Sir Apfelot, 2024-04-10): German overview with the 2017 high CPU reports and several workarounds.
5. [SOLVED: Set True Tone, Auto Brightness, and Brightness Level (Display Settings)](https://community.jamf.com/general-discussions-2/solved-set-true-tone-auto-brightness-and-brightness-level-display-settings-32080) (Jamf Nation, 2024-01-30): Admins compare display settings scripts, with mixed results, including changes that revert.

## Not known yet

- What it connects to

## Discuss corebrightnessd

Seen it use too much CPU, or know what is missing here? [Open an issue about corebrightnessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corebrightnessd%3A%20&process=corebrightnessd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corebrightnessd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corebrightnessd.md)
