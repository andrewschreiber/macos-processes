---
name: "systemsoundserverd"
summary: "Plays short system sounds, such as alert beeps and notification sounds, when apps ask for them."
summary_basis: reported
path: "/usr/sbin/systemsoundserverd"
kind: daemon
launchd_labels: ["com.apple.audio.systemsoundserverd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemsoundserverd

Plays short system sounds, such as alert beeps and notification sounds, when apps ask for them.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Alert sounds, Notification sounds, Short sounds that apps play through AudioServices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about systemsoundserverd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemsoundserverd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemsoundserverd%3A%20&process=systemsoundserverd) |

## What it does

Apple's man page says only that it is for Core Audio related purposes, but developers who traced it report that NSBeep, NSSound.beep, the AudioServices sound calls and notifications with a sound all go through it. launchd runs it as root and publishes the Mach service com.apple.audio.SystemSoundServer-OSX.

**History.** The man page says it was introduced with OS X 10.11. In December 2020, WebKit changed its macOS sandbox to stop web content processes from looking up the daemon's Mach service.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemsoundserverd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/systemsoundserverd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.5 to 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.audio.systemsoundserverd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Alert sounds and app cues that use AudioServices can go silent. In one report of a stuck daemon, NSSound and AVAudioPlayer sounds still worked. ([reported](https://github.com/Akurganow/slovo/issues/182))
- Notification sounds would probably not play. ([inferred](https://dev.to/zernonia/which-app-made-that-beep-tracing-system-sounds-on-macos-3987))

## Why it gets busy

- An app or Notification Center asks for a system sound; the daemon logs each request it accepts. ([reported](https://dev.to/zernonia/which-app-made-that-beep-tracing-system-sounds-on-macos-3987))

**Normal or not?** Core Audio normally names this daemon, not the requesting app, as the source of a beep. Its log lines name the requesting process, which is NotificationCenter for notifications. One macOS 27.0 report describes a fault state: the daemon logs \\"Starting audio\\" for each request, but no sound plays.

## What you can do

- If alert sounds go silent but other audio works, run: sudo killall systemsoundserverd. One developer on macOS 27.0 reports that this restored them without a reboot. launchd restarts the daemon on the next request. **Risk:** Needs an administrator password, may cut off a playing system sound, and the fault may return. ([reported](https://github.com/Akurganow/slovo/issues/182))
- To find which app causes a beep, watch the daemon's "Incoming Request" lines live with log stream; they give the caller's process ID and name. **Risk:** Read-only. log show will not find these lines later. For notification sounds, check NotificationCenter's log lines for the app. ([reported](https://dev.to/zernonia/which-app-made-that-beep-tracing-system-sounds-on-macos-3987))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.audio.SystemSoundServer-OSX`.

## launchd jobs

- `com.apple.audio.systemsoundserverd` (daemon): `/System/Library/LaunchDaemons/com.apple.audio.systemsoundserverd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Which app made that beep? Tracing system sounds on macOS](https://dev.to/zernonia/which-app-made-that-beep-tracing-system-sounds-on-macos-3987) (DEV Community, 2026-12-04): Log predicate and line format that reveal which app asked for a sound.
2. [Sound cues fall silent when macOS stops completing alert sounds, and Slovo leaves no readable trace](https://github.com/Akurganow/slovo/issues/182) (GitHub, 2026-10-16): Log evidence of the daemon sticking after a coreaudiod failure on macOS 27.0, and what restored the sounds.
3. [\[macOS\] Deny mach-lookup to the service 'com.apple.audio.SystemSoundServer-OSX' in the WebContent process](https://bugs.webkit.org/show_bug.cgi?id=219590) (WebKit Bugzilla, 2020-12-07): Record of the WebKit sandbox change.

## Not known yet

- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss systemsoundserverd

Seen it use too much CPU, or know what is missing here? [Open an issue about systemsoundserverd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemsoundserverd%3A%20&process=systemsoundserverd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemsoundserverd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/systemsoundserverd.md)
