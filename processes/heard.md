---
name: "heard"
summary: "Apple's hearing accessibility agent, tied by user reports and scripts to Background Sounds; entitlements suggest Bluetooth hearing device support too."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/HearingCore.framework/heard"
kind: agent
launchd_labels: ["com.apple.accessibility.heard"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# heard

Apple's hearing accessibility agent, tied by user reports and scripts to Background Sounds; entitlements suggest Bluetooth hearing device support too.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Background Sounds (Accessibility \> Audio), Hearing Devices (Accessibility), probable link |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about heard](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22heard%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=heard%3A%20&process=heard) |

## What it does

It is a per-user launchd agent from the private HearingCore framework, and its Bluetooth, audio accessory and HearingModeService entitlements suggest work with hearing aids and AirPods. One Mach service name refers to sound detection notifications, but no source found explains its use on a Mac.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessibility.heard"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/HearingCore.framework/heard`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.1 MB |
| CPU time, idle desktop | 0.31 s in 30 minutes, 0.77 s in the first hour after startup |
| Wakeups, idle desktop | 1624 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Background Sounds changes made by scripts may not take effect, because the scripts need heard to reload the setting. ([inferred](https://github.com/raycast/extensions/pull/31228))
- Probably the connection to and controls for paired Made for iPhone hearing devices. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Audio \> Background sounds controls that feature only. No supported switch for all of heard was found.

## Why it gets busy

- On modified iOS-based firmware without the Bluetooth audio accessory service, heard retried it without pause, using about two cores with launchd. The report does not cover standard Macs. ([reported](https://github.com/tiann/iDroid/pull/361))

**Normal or not?** A missing heard is not by itself a fault: a Raycast extension fix notes that it can already have exited right after Background Sounds is turned off.

## What you can do

- If heard seems tied to unwanted ambient sound, open System Settings \> Accessibility \> Audio and turn off Background sounds. **Risk:** Ambient sound stops, but heard may still run for other hearing features. ([inferred](https://support.apple.com/guide/mac-help/mchl3061cdc6))
- If a paired hearing device misbehaves, click Forget this device in System Settings \> Accessibility \> Hearing Devices, then pair it again. **Risk:** The device stays disconnected until paired again. The link to heard is inferred. ([inferred](https://support.apple.com/guide/mac-help/mchle83953a5))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`.
- **Entitlements:** 46, among them private user data (2), protected system storage (2), credentials and keys (1), kernel and hardware (1), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessibility.heard`, `com.apple.aps.heard`, `com.apple.private.alloy.hearing-idswake`, `com.apple.usernotifications.delegate.com.apple.SoundDetectionNotifications`.
- **Network:** No source describes its traffic. Entitlements for Apple push notifications, iCloud (CloudKit) and Apple device-to-device messaging mean it can probably sync or relay hearing data between a user's devices.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`, `com.apple.private.security.storage.universalaccess`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`

**Other:** `application-identifier`, `com.apple.AudioAccessoryServices`, `com.apple.BTServer.allowRestrictedServices`, `com.apple.BTServer.programmaticPairing`, `com.apple.CommCenter.fine-grained`, `com.apple.CompanionLink`, `com.apple.HearingModeService`, `com.apple.SystemBannerService`, `com.apple.application-identifier`, `com.apple.bluetooth.system`, `com.apple.bluetooth.xpc`, `com.apple.bluetoothaudiod.cb`, `com.apple.bluetoothaudiod.leaudio-extension`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.private.accessibility.visuals`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.system-banner-client`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-lookup.local-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.telephonyutilities.callservicesd`, `com.apple.videoconference.allow-conferencing`

</details>

## Files

- `com.apple.ComfortSounds (preferences domain)`: Holds the Background Sounds on or off state. Community scripts write it, then signal heard to reload. ([source](https://gist.github.com/sloanlance/0bd6ab31a93c4e24539e8317b1c6a46a))
- `/System/Library/LaunchAgents/com.apple.accessibility.heard.plist`: The launchd job definition, per a community list of launchd services. ([source](https://gist.github.com/dmattera/883a4457b67534df795cdd0fa1651a26?permalink_comment_id=4421893))

## launchd jobs

- `com.apple.accessibility.heard` (agent): `/System/Library/LaunchAgents/com.apple.accessibility.heard.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fwprep: disable heard, which reconnects to a pruned audioaccessoryd without pause](https://github.com/tiann/iDroid/pull/361) (GitHub, 2026-12-11): Shows the audioaccessoryd dependency and the retry loop without it, on modified firmware, not a standard Mac.
2. [Heard process on Mac](https://web.archive.org/web/20261116203242/https://discussions.apple.com/thread/254720479) (Apple Community, archived copy): Users trace heard to Background Sounds and show a log filter for the com.apple.Hearing subsystem.
3. [\[Background Sounds\] Fix toggle error when the heard daemon is not running](https://github.com/raycast/extensions/pull/31228) (GitHub, 2026-09-17): Explains why a Background Sounds toggle showed an error when heard was not running, though the setting was saved.
4. [Observe Call State Logs via heard daemon (accessibility service)](https://developer.apple.com/forums/thread/705888) (Apple Developer Forums, 2022-05): iOS logs show heard tracking calls for Background Sounds and shutting down when not needed.
5. [bgsounds.sh: Toggle macOS Background Sounds on or off.](https://gist.github.com/sloanlance/0bd6ab31a93c4e24539e8317b1c6a46a) (GitHub Gist): Script showing the Background Sounds preference keys and the signal sent to heard.

## Not known yet

- Result of removing it

## Discuss heard

Seen it use too much CPU, or know what is missing here? [Open an issue about heard](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=heard%3A%20&process=heard) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22heard%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/heard.md)
