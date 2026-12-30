---
name: "AirPlay Receiver"
summary: "Probably runs AirPlay Receiver, which lets an iPhone, iPad or another Mac stream video and audio to this Mac."
summary_basis: inferred
path: "/System/Library/CoreServices/AirPlay Receiver.app/Contents/MacOS/AirPlay Receiver"
kind: agent
launchd_labels: ["com.apple.AirPlayReceiverLaunchAgent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AirPlay Receiver

Probably runs AirPlay Receiver, which lets an iPhone, iPad or another Mac stream video and audio to this Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login, restarted under conditions |
| Connected with | AirPlay to Mac, iPhone and iPad screen mirroring to a Mac, AirPlay Receiver in System Settings |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AirPlay Receiver](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlay%20Receiver%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlay%20Receiver%3A%20&process=AirPlay%20Receiver) |

## What it does

launchd starts it at load as an agent for the logged-in user and keeps it alive, so it can be present when nothing is streaming. Its entitlements also cover Bluetooth, Wi-Fi, device pairing and protected content playback, and its links to AirPlayReceiverKit, AVKit and SwiftUI suggest that it also shows the player or prompts; no Apple page found describes it.

**History.** Apple says the feature needs macOS 12 or later. Reports on earlier versions show ControlCenter as the process behind it; no source found says when the separate app appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.airplay.receiver"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AirPlay Receiver.app/Contents/MacOS/AirPlay Receiver`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 4.12 s in 30 minutes, 8.15 s in the first hour after startup |
| Wakeups, idle desktop | 1667 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Streaming video, photos or audio to this Mac from an iPhone, iPad or another Mac would probably stop. (inferred)
- Mirroring an iPhone or iPad screen on this Mac would probably stop. (inferred)

**Supported way to turn it off.** System Settings \> General \> AirDrop & Continuity \> AirPlay Receiver

## What you can do

- If you do not stream to this Mac, turn off AirPlay Receiver in System Settings \> General \> AirDrop & Continuity. **Risk:** Other devices can no longer stream or mirror to this Mac; no source found confirms that the process then exits. ([documented](https://support.apple.com/guide/mac-help/mchld7e543a0))
- If strangers see this Mac in their AirPlay list, set "Allow AirPlay for" to Current User. **Risk:** Blocks streaming from devices not signed in to your Apple Account. ([documented](https://support.apple.com/guide/mac-help/mchl6a407f99/mac))
- To keep access open to others, turn on "Require password" in the AirPlay Receiver options and set a password. **Risk:** People who stream may have to enter the password on their device. ([documented](https://support.apple.com/guide/mac-help/mchl6a407f99/mac))

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 53, among them private user data (1), credentials and keys (1), kernel and hardware (4), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** Its entitlements allow incoming and outgoing connections. Apple lists TCP ports 5000 and 7000 for AirPlay, but no source found confirms which process holds them on macOS 27; reports on earlier versions name ControlCenter.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.CompanionLink`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.airplay.allows-set-advertising-access-mode`, `com.apple.airplay.receiver.mediaremote.services`, `com.apple.airplay.receiverservices`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.bluetooth.system`, `com.apple.coremedia.allow-mpeg4streaming`, `com.apple.coremedia.allow-protected-content-playback`, `com.apple.coremedia.salplayer`, `com.apple.private.MobileActivation`, `com.apple.private.SkyLight.contentstream`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.writer`, `com.apple.private.commerce`, `com.apple.private.corewifi`, `com.apple.private.fpsd.client`, `com.apple.private.rtcreportingd`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.windowmanager`, `com.apple.rapport.Client`, `com.apple.security.device.bluetooth`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.selectivesharing.session_system`, `com.apple.selectivesharing.system`, `com.apple.timed`, `com.apple.timed.sources`, `com.apple.videoconference.allow-conferencing`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.manager-access`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`, `fairplay-client`

</details>

## Management profile keys

- `allowAirPlayIncomingRequests (com.apple.applicationaccess)`: False disables incoming AirPlay requests; the default is true. Requires macOS 12.3 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.AirPlayReceiverLaunchAgent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.AirPlayReceiverLaunchAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AirBorne](https://oligo.security/blog/airborne) (Oligo Security, 2025): Explains the 2025 AirPlay flaws and which receiver settings exposed a Mac, not this process.
2. [The macOS system must disable Airplay Receiver](https://www.stigviewer.com/stigs/apple_macos_26_tahoe/2026-02-11/finding/V-277124) (STIG Viewer, 2026-02-11): Gives the compliance check and profile fix that disable the feature on macOS 26.
3. [Disabling AirPlay Receiver](https://community.jamf.com/t5/jamf-pro/disabling-airplay-receiver/m-p/254690) (Jamf Nation, 2021-12-20): Admins compare a profile that users could undo with the restrictions key for the feature.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Its files on disk

## Discuss AirPlay Receiver

Seen it use too much CPU, or know what is missing here? [Open an issue about AirPlay Receiver](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlay%20Receiver%3A%20&process=AirPlay%20Receiver) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlay%20Receiver%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airplay-receiver.md)
