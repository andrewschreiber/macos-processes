---
name: "MIDIServer"
summary: "Shared MIDI service that loads driver plug-ins and passes MIDI data between music apps and drivers."
summary_basis: documented
path: "/System/Library/Frameworks/CoreMIDI.framework/MIDIServer"
kind: agent
launchd_labels: ["com.apple.midiserver"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MIDIServer

Shared MIDI service that loads driver plug-ins and passes MIDI data between music apps and drivers.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Audio MIDI Setup (MIDI Studio window), Music apps that use MIDI, such as Logic Pro and Cubase, MIDI keyboards, controllers and interfaces, Bluetooth MIDI devices, Network MIDI sessions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about MIDIServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MIDIServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MIDIServer%3A%20&process=MIDIServer) |

## What it does

A launchd agent running as the logged-in user, with one instance serving every CoreMIDI app. Its entitlements cover DriverKit and Bluetooth access and turn off library validation, so it can load driver plug-ins signed by other developers.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MIDIServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/CoreMIDI.framework/MIDIServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- CoreMIDI apps cannot exchange MIDI data with drivers and their devices. (inferred)
- An app whose first CoreMIDI call comes while MIDIServer is shutting down gets error -304, and its later calls fail until it is relaunched. ([reported](https://github.com/csound/csound/pull/3834))

## Why it gets busy

- An audio interface's control app: one user on macOS 10.14 saw a steady 56% CPU until RME TotalMix FX quit. ([reported](https://forum.rme-audio.de/viewtopic.php?id=27742))

**Normal or not?** It starts when an app first uses CoreMIDI and stops after the last such app quits (about 5.4 seconds on macOS 27, by one developer's measurement), so its absence with no MIDI app open is expected.

## What you can do

- Quit MIDI apps one at a time while watching MIDIServer in Activity Monitor. If the load stops with one, check that app or its device. **Risk:** MIDI stops in each app you quit. Save first. ([inferred](https://forum.rme-audio.de/viewtopic.php?id=27742))
- After adding or removing a MIDI driver, quit every MIDI app, then open one again, because MIDIServer keeps old drivers in memory until it restarts. **Risk:** No MIDI in any app until you reopen it. ([reported](https://www.soundonsound.com/techniques/audio-midi-setup))
- Update the driver and firmware of your MIDI or audio interface. The user with the RME load saw it go away after this, but could not confirm a lasting fix. **Risk:** An interrupted firmware update can fail. A new driver may not suit older apps or macOS versions. ([reported](https://forum.rme-audio.de/viewtopic.php?id=27742))
- If an app gets CoreMIDI error -304 at launch, quit it, wait several seconds, then reopen it. It may have started while MIDIServer was shutting down. **Risk:** Unsaved work in that app is lost. ([inferred](https://github.com/csound/csound/pull/3834))

## What it can reach

- **Entitlements:** 6, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.midiserver`, `com.apple.midiserver.io`.
- **Network:** No fixed servers are known. Audio MIDI Setup can create Network MIDI 2.0 or RTP sessions with other computers, but Apple's guide does not say which process carries that traffic.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`

**Other:** `com.apple.bluetooth.system`, `com.apple.private.midi.driver-host`, `com.apple.security.cs.disable-library-validation`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `/Library/Audio/MIDI Drivers`: Usual place for third-party MIDI driver plug-ins, loaded when MIDIServer starts. ([source](https://www.soundonsound.com/techniques/audio-midi-setup))
- `~/Library/Audio/MIDI Configurations`: Audio MIDI Setup configurations, according to a 2008 article. Not checked on current macOS. ([source](https://www.soundonsound.com/techniques/audio-midi-setup))

## launchd jobs

- `com.apple.midiserver` (agent): `/System/Library/LaunchAgents/com.apple.midiserver.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [midi: never crash at start-up when macOS stops its MIDI server](https://github.com/radio-crestin/church-hub/pull/94) (GitHub, 2026-10-04): Measures the macOS 27 shutdown delay and shows app crashes before and after a workaround.
2. [test(coremidi): keep MIDIServer running during the tests](https://github.com/csound/csound/pull/3834) (GitHub, 2026-12-29): For developers: error -304 failure counts and a helper process that keeps the server running.
3. [Cubase 15 not opening Spins on Coremidi on Mac Tahoe](https://forums.steinberg.net/t/cubase-15-not-opening-spins-on-coremidi-on-mac-tahoe/1032712) (Steinberg Forums, 2026-05-16): Cubase hang on macOS 26.3. One user fixed it by rebooting. One suggested step deletes third-party MIDI drivers.
4. [macOS Mojave: TotalMix MIDIServer high CPU load](https://forum.rme-audio.de/viewtopic.php?id=27742) (RME User Forum, 2018-10-11): Links the load to one app and the order in which devices were powered on.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss MIDIServer

Seen it use too much CPU, or know what is missing here? [Open an issue about MIDIServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MIDIServer%3A%20&process=MIDIServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MIDIServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/midiserver.md)
