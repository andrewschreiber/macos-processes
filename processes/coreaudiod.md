---
name: "coreaudiod"
summary: "The Core Audio system daemon, which connects apps to speakers, microphones, audio plug-ins and sound settings."
summary_basis: reported
path: "/usr/sbin/coreaudiod"
kind: daemon
launchd_labels: ["com.apple.audio.coreaudiod"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coreaudiod

The Core Audio system daemon, which connects apps to speakers, microphones, audio plug-ins and sound settings.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_coreaudiod |
| Starts | On demand |
| Connected with | Sound settings, Audio MIDI Setup, Speakers, headphones and microphones, Bluetooth audio, Third-party virtual audio devices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about coreaudiod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreaudiod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreaudiod%3A%20&process=coreaudiod) |

## What it does

Google Project Zero describes its Mach service, com.apple.audio.audiohald, as the interface to the Hardware Abstraction Layer. launchd runs it as the \_coreaudiod user, not root, and its entitlements and service names also point to AirPlay, Bluetooth audio, voice trigger and virtual machine sound.

**History.** Introduced with Mac OS X 10.4, per its man page. Users and driver developers report that launchctl kickstart can no longer restart it since macOS 14.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.coreaudiod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/coreaudiod`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.66 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.9 to 5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.audio.coreaudiod`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Playback and recording in apps that use Core Audio. (inferred)
- Audio devices from third-party HAL plug-in drivers. (inferred)

## Why it gets busy

- An app keeps an audio stream open. A Firefox bug describes coreaudiod staying active after the tab that played audio was closed. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=1821102))
- A crashed Bluetooth daemon. A MacStadium customer saw high CPU in coreaudiod and launchd until blued ran again (macOS version not stated). ([reported](https://docs.macstadium.com/iaas/iaas-faqs/why-are-coreaudiod-and-launchd-using-a-high-amount-of-resources.md))

## What you can do

- If sound stops completely, restart Core Audio with: sudo killall coreaudiod. The cited guide gives this for macOS 14.4 and later, and a launchctl kickstart command for earlier versions. **Risk:** Cuts sound in all apps and can interrupt calls or recordings. The problem can return if its cause remains. ([reported](https://bluetomatomedia.com/tools/restarting-the-macos-audio-drivers))
- For crackling while Xcode simulators run on macOS 26, delete unused virtual devices in Xcode. **Risk:** Also deletes the apps and data in the simulator. ([reported](https://www.macg.co/macos/2025/10/xcode-fait-craquer-macos-tahoe-304617))
- If it stays active with no sound playing, quit Firefox and other audio apps one at a time until it settles. **Risk:** Unsaved work can be lost. (inferred)
- If trouble began after installing an audio driver, find it in /Library/Audio/Plug-Ins/HAL, remove it with its vendor's uninstaller, then reboot. **Risk:** Apps that depend on the virtual device lose that input or output. (inferred)

## What it can reach

- **Entitlements:** 32, among them private user data (1), protected system storage (1), security controls (1), kernel and hardware (5). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.BTAudioHALPluginAccessories`, `com.apple.audio.audiohald`, `com.apple.audio.coreaudiod`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.rootless.storage.AudioSettings`

**Security controls:** `com.apple.private.security.syspolicy.kext-management`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.private.exclaves.kernel-domain`, `com.apple.private.kernel.audio_latency`, `com.apple.private.kernel.work-interval`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.modelmanager.inferenceMonitor`, `com.apple.private.AppleProcessorTrace.Trace`, `com.apple.private.ZhuGeInternalSupport.CopyValue`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.airplay.mangrove.client`, `com.apple.private.aop-audio.user-access`, `com.apple.private.aop-voicetrigger.user-access`, `com.apple.private.audio.coreaudiod`, `com.apple.private.audio.driver-host`, `com.apple.private.coreaudio.rpbserver`, `com.apple.private.ppm.client`, `com.apple.private.security.clear-library-validation`, `com.apple.private.stackshot.stats`, `com.apple.private.virtio.sound.user-access`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.soft-mode`, `com.apple.security.hardened-process.enhanced-security-version`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.systemstatus.publisher.domains`, `com.apple.tailspin.cputrace`, `com.apple.tailspin.dump-output`

</details>

## Files

- `/Library/Audio/Plug-Ins/HAL`: Holds Audio Server driver plug-ins, which add virtual audio devices. Apple's sample says to reboot after installing one. ([source](https://developer.apple.com/tutorials/data/documentation/coreaudio/creating-an-audio-server-driver-plug-in.md))
- `/Library/Preferences/Audio/com.apple.audio.DeviceSettings.plist`: Saved audio device settings, named in Google Project Zero's 2026 research on coreaudiod.

## launchd jobs

- `com.apple.audio.coreaudiod` (daemon): `/System/Library/LaunchDaemons/com.apple.audio.coreaudiod.plist`

## Security history

- [CVE-2024-54529](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to execute arbitrary code out of its sandbox or with certain elevated privileges. Apple names the component Audio, not this process.
- [CVE-2025-31235](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: An app may be able to cause unexpected system termination. Apple names the component Audio, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Breaking the Sound Barrier, Part I: Fuzzing](https://projectzero.google/2025/05/breaking-sound-barrier-part-i-fuzzing.html) (Google Project Zero, 2025-05): Explains the Mach service, which sandboxed apps can reach it, and how a since-fixed flaw was found.
2. [Firefox keeps coreaudiod active, which prevents sleep on MacOS](https://bugzilla.mozilla.org/show_bug.cgi?id=1821102) (Mozilla Bugzilla): Tracks why Firefox can hold streams open, with reports up to macOS 26.6.2.
3. [Xcode fait craquer macOS Tahoe](https://www.macg.co/macos/2025/10/xcode-fait-craquer-macos-tahoe-304617) (MacGeneration, 2025-10-29): French report on crackling when iPhone simulators overload the Mac on macOS 26.
4. [Install fails on macOS 14](https://github.com/kyleneideck/BackgroundMusic/issues/705) (GitHub, 2023-12-05): Shows how a driver installer handled the macOS 14.4 restart change.
5. [Why are coreaudiod and launchd using a high amount of resources?](https://docs.macstadium.com/iaas/iaas-faqs/why-are-coreaudiod-and-launchd-using-a-high-amount-of-resources.md) (MacStadium): One hosted Mac case linking high CPU to a crashed Bluetooth daemon. Its commands may not suit current macOS.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss coreaudiod

Seen it use too much CPU, or know what is missing here? [Open an issue about coreaudiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coreaudiod%3A%20&process=coreaudiod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coreaudiod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coreaudiod.md)
