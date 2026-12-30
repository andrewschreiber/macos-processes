---
name: "audiomxd"
summary: "Manages which device gets the audio route, between this Mac and nearby Apple devices such as iPhones and iPads."
summary_basis: documented
path: "/usr/libexec/audiomxd"
kind: daemon
launchd_labels: ["com.apple.audiomxd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# audiomxd

Manages which device gets the audio route, between this Mac and nearby Apple devices such as iPhones and iPads.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_audiomxd |
| Starts | On demand |
| Connected with | AirPods automatic switching, Sound output selection, AirPlay, Bluetooth audio, System sounds and volume |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about audiomxd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22audiomxd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=audiomxd%3A%20&process=audiomxd) |

## What it does

It runs under its own \_audiomxd account, holds Bluetooth entitlements and links Apple's MediaExperience and AudioSessionServer frameworks; its launchd job also offers audio session services. In one developer's macOS 27 tests, it made output changes picked in the Sound menu and some the system log marked as transient, while the developer attributed automatic moves to AirPods to audioaccessoryd.

**History.** Its man page says it was introduced with macOS 14.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audiomxd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/audiomxd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.2 to 3.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** Removed on its own on macOS 27.3.1, the image booted, and AirPlayXPCHelper then exited with an error. At the login screen of a VM with a virtual sound device, removing it also ended a busy loop between it and configd. That loop was not seen on a logged-in desktop.

**`launchctl disable`** (`com.apple.audiomxd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably audio handoff between this Mac and a nearby iPhone or iPad, its job according to the man page. (inferred)
- Probably AirPlay route selection, volume control and some system sounds, based on the service names in its launchd job. (inferred)

**Supported way to turn it off.** For AirPods switching only, not the daemon: System Settings \> Bluetooth \> Info button next to your AirPods \> Audio & Routing (if shown) \> Connect to This Mac \> When Last Connected to This Mac.

## Why it gets busy

- Mac asleep or at the login window: admins and users on macOS 15.2 saw near 100% CPU, cause not confirmed. ([reported](https://community.jamf.com/general-discussions-2/audiomx-process-maxed-out-34938))
- An Apple Remote Desktop connection, according to one admin. ([reported](https://community.jamf.com/general-discussions-2/audiomx-process-maxed-out-34938))
- Speakers plugged into a display's headphone jack. One Mac mini user tied this to very high CPU and memory use. ([reported](https://web.archive.org/web/20261116111853/https://discussions.apple.com/thread/255974341), not rechecked)
- Missing Bluetooth service, for example in a macOS guest with bluetoothd disabled. On macOS 27.2.1 it retried and logged an error about once per second. ([reported](https://github.com/tiann/iDroid/issues/5068))
- No user logged in, on a modified macOS 27.3 beta image on non-Apple hardware. A retry loop wrote about 78,000 to 274,000 log lines in 10 minutes. ([reported](https://github.com/yzddmr6/onepluspad-2pro-macos/pull/177))

## What you can do

- If speakers are plugged into a display, set System Settings \> Sound \> "Play sound effects through" to the built-in speakers, which one user reported ended the high CPU use. **Risk:** Alert sounds play from the Mac, not the external speakers. ([reported](https://web.archive.org/web/20261116111853/https://discussions.apple.com/thread/255974341), not rechecked)
- Briefly turn Bluetooth off as a test. This stopped the CPU spike for one admin, who had earlier seen it continue with Bluetooth and Wi-Fi off. **Risk:** Bluetooth keyboards, mice and headphones disconnect. Have a wired or built-in keyboard and pointer ready. ([reported](https://community.jamf.com/general-discussions-2/audiomx-process-maxed-out-34938))

## What it can reach

- **Entitlements:** 15, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** 13, for example `com.apple.airplay.agent.services`, `com.apple.audio.AudioSession`, `com.apple.audio.SystemSoundServer-OSX`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.exclaves.kernel-domain`

**Other:** `com.apple.AudioAccessoryServices`, `com.apple.BluetoothServices`, `com.apple.application-identifier`, `com.apple.bluetooth.system`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.mediaremote.full-now-playing-read-access`, `com.apple.private.SkyLight.displaysyncsessioncontrol`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.audio.hal.aop-audio.user-access`, `com.apple.private.audio.orchestration.historicalaudiod`, `com.apple.private.exclaves.conclave-host`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.sysctl.read-only`

</details>

## launchd jobs

- `com.apple.audiomxd` (daemon): `/System/Library/LaunchDaemons/com.apple.audiomxd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [(macOS)\[Bluetooth\] audiomxd logs an HFP controller error every second when Bluetooth XPC is unavailable](https://github.com/tiann/iDroid/issues/5068) (GitHub, 2026-12-25): Counts the log errors in a macOS 27.2.1 guest without bluetoothd. The project later fixed the retries.
2. [image: keep CoreMedia routing on AirPlayXPCHelper before login](https://github.com/yzddmr6/onepluspad-2pro-macos/pull/177) (GitHub, 2026-12-10): Analyzes the pre-login retry loop on a modified macOS 27.3 beta image; the proposed change did not solve it.
3. [Mac screen mirroring drops: 64 s timeout with audio advertising off, and "Allow new connections" drops the session on Bluetooth LE discovery probes](https://github.com/jqssun/android-airplay-server/issues/54) (GitHub, 2026-10-05): Uses audiomxd logs to explain why mirroring to a third-party AirPlay receiver ends after about a minute.
4. [audiomx process maxed out](https://community.jamf.com/general-discussions-2/audiomx-process-maxed-out-34938) (Jamf Nation, 2025-01-21): Several admins compare high CPU use, blocked logins and attempted fixes on managed Macs.

## Not known yet

- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss audiomxd

Seen it use too much CPU, or know what is missing here? [Open an issue about audiomxd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=audiomxd%3A%20&process=audiomxd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22audiomxd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/audiomxd.md)
