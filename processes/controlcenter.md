---
name: "ControlCenter"
summary: "Runs Control Center and its menu bar controls, such as Wi-Fi, Bluetooth, sound and display, and listens for incoming AirPlay."
summary_basis: documented
path: "/System/Library/CoreServices/ControlCenter.app/Contents/MacOS/ControlCenter"
kind: agent
launchd_labels: ["com.apple.controlcenter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ControlCenter

Runs Control Center and its menu bar controls, such as Wi-Fi, Bluetooth, sound and display, and listens for incoming AirPlay.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/controlcenter)

## Why is ControlCenter using so much CPU?

- The menu bar clock shows seconds or flashes the time separators. Two users measured about 2 to 3 percent CPU, and almost nothing with these options off (2023 and 2025). ([mjtsai.com](https://mjtsai.com/blog/2023/10/04/control-center-in-macos-always-using-cpu/), reported)
- A memory problem on macOS Monterey in 2021. Users reported Control Center growing to 20 GB of RAM or more. ([macrumors.com](https://www.macrumors.com/2021/11/01/macos-monterey-memory-leak-user-reports), reported)

**Normal or not?** Listening on TCP ports 5000 and 7000 is expected while AirPlay Receiver is on; a developer reports that it stops when the receiver is turned off.

## What you can do

- If it uses CPU all the time, turn off seconds and flashing time separators in the menu bar clock options. One user had to change another clock option before this took effect. **Risk:** No seconds or blinking in the clock. Reports are from 2023 and 2025, so newer versions may differ. ([mjtsai.com](https://mjtsai.com/blog/2023/10/04/control-center-in-macos-always-using-cpu/), reported)
- If your own server needs port 5000 or 7000, turn off AirPlay Receiver in System Settings \> General \> AirDrop & Continuity, or move the server to another port. **Risk:** Other Apple devices cannot stream to this Mac with AirPlay. ([developer.apple.com](https://developer.apple.com/forums/thread/682332), reported, not rechecked)

## Is ControlCenter a virus?

The genuine ControlCenter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.controlcenter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ControlCenter.app/Contents/MacOS/ControlCenter`.

## Can I disable ControlCenter?

- Control Center and its menu bar controls. (inferred)
- On macOS 26, probably other apps' menu bar icons too, because developers report that Control Center owns their windows. (inferred)
- Probably receiving AirPlay streams, because this process holds the AirPlay ports. ([developer.apple.com](https://developer.apple.com/forums/thread/682332), inferred, not rechecked)

**Supported way to turn it off.** No switch for Control Center as a whole was found. AirPlay listener: System Settings \> General \> AirDrop & Continuity \> AirPlay Receiver.

## What does ControlCenter do?

It is a per-user launchd agent that launchd restarts if it exits, and its job registers services for status items, system banners and Control Center modules. Its entitlements cover Bluetooth, AirPlay, AirDrop, Focus and audio output.

**Starts.** Restarted under conditions.

**Connected with.** Control Center, Menu bar items and clock, AirPlay Receiver, Wi-Fi, Bluetooth and Sound controls, Focus.

**History.** Control Center came to the Mac with macOS 11 Big Sur in 2020. The AirPlay port listeners were noticed with macOS 12 Monterey. Developers report that on macOS 26 it owns every status item window.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 26 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 1.02 s in the first hour after startup |
| Wakeups, idle desktop | 34 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`, calendars, microphone, screen recording, `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 150, among them private user data (3), protected system storage (2), credentials and keys (1), kernel and hardware (6), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.SystemBanner`, `com.apple.SystemBannerService`, `com.apple.controlcenter.ccutil`.
- **Network:** Listens on TCP ports 5000 and 7000, both listed by Apple for AirPlay, when AirPlay Receiver is on.

<details><summary>All 150 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.get-identity-for-credential`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.universalaccess`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.driverkit.driver-access`
- `com.apple.private.iokit.batterydata`
- `com.apple.private.iokit.updatemodepreference`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`
- `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.network.socket-delegate`

**Other**

- `FairPlay-Classic-Client`
- `com.apple.AudioAccessoryServices`
- `com.apple.CompanionLink`
- `com.apple.HearingModeService`
- `com.apple.PairingManager.HomeKit`
- `com.apple.PairingManager.Read`
- `com.apple.PairingManager.Write`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.airplay.allows-set-advertising-access-mode`
- `com.apple.airplay.receiver.mediaremote.services`
- `com.apple.airplay.receiverservices`
- `com.apple.application-identifier`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.chrono.controls`
- `com.apple.chrono.widgetRenderer`
- `com.apple.chronoservices`
- `com.apple.coremedia.allow-mpeg4streaming`
- `com.apple.coremedia.allow-protected-content-playback`
- `com.apple.coremedia.salplayer`
- `com.apple.developer.ubiquity-container-identifiers`
- `com.apple.duetexpertd.ControlCenter`
- `com.apple.imagent`
- `com.apple.imdpersistence.IMDPersistenceAgent-GroupMetadata`
- `com.apple.intelligentrouting.recommendationservice`
- `com.apple.mediaremote.send-commands`
- `com.apple.powerui.smartcharging`
- `com.apple.private.CommandAndControl.utility`
- `com.apple.private.DictationIM.feedback`
- `com.apple.private.MobileActivation`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.ShazamKit`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.SkyLight.event.monitor`
- `com.apple.private.SkyLight.systemgestures`
- `com.apple.private.activitykit.ephemeralActivityRequester`
- `com.apple.private.activitykit.unboundedActivityRequester`
- `com.apple.private.airdrop.discovery`
- `com.apple.private.airdrop.settings`
- `com.apple.private.avfoundation.capture.allow-set-any-user-preferred-camera`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.writer`
- `com.apple.private.chrono-extension-host`
- `com.apple.private.cmcapture.frame-receiver`
- `com.apple.private.commerce`
- `com.apple.private.controlcenter.helper`
- `com.apple.private.controlcenter.ringlighthelper`
- `com.apple.private.corewifi`
- `com.apple.private.disable.screencapturekit.alert`
- `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`
- `com.apple.private.donotdisturb.mode.assertion.client-identifiers`
- `com.apple.private.donotdisturb.mode.assertion.user-requested.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.modify.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.request.client-identifiers`
- `com.apple.private.donotdisturb.modeconfiguration.updates.client-identifiers`
- `com.apple.private.donotdisturb.settings.modify.client-identifiers`
- `com.apple.private.donotdisturb.settings.request.client-identifiers`
- `com.apple.private.donotdisturb.settings.updates.client-identifiers`
- `com.apple.private.donotdisturb.state.request.client-identifiers`
- `com.apple.private.donotdisturb.state.updates.client-identifiers`
- `com.apple.private.fpsd.client`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.menubar.av-module-provider`
- `com.apple.private.menubar.control-center`
- `com.apple.private.menubar.system-banners`
- `com.apple.private.messages.collaboration-initiate-send`
- `com.apple.private.mobiletimerd`
- `com.apple.private.nc.dnd.read`
- `com.apple.private.nc.dnd.write`
- `com.apple.private.notificationcenter.menu`
- `com.apple.private.replicator.controller`
- `com.apple.private.rtcreportingd`
- `com.apple.private.screencapturekit`
- `com.apple.private.screencapturekit.sharingsessionsystemui`
- `com.apple.private.screencapturekit.suppress-screen-indicator`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionagent.spi`
- `com.apple.private.sessionkit.alertPresenter`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.listener`
- `com.apple.private.sessionkit.presentationAssertionRequester`
- `com.apple.private.sessionkit.sessionFinisher`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.private.shared-with-you.on-screen-content`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.skylight.avmodule`
- `com.apple.private.skylight.expanse`
- `com.apple.private.skylight.privacy-indicator`
- `com.apple.private.skylight.statusbar`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.sociallayer.shareable-content`
- `com.apple.private.speech.synthesis.custom.voices.allow`
- `com.apple.private.systemstats.analysis-client`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.universalcontrol`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.usernotifications.forwarding`
- `com.apple.private.wifi-ui.join-delegate`
- `com.apple.private.windowmanager`
- `com.apple.private.windowmirroring`
- `com.apple.rapport.Client`
- `com.apple.runningboard.assertions.chronod`
- `com.apple.runningboard.assertions.frontboard`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-groups`
- `com.apple.security.device.bluetooth`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.selectivesharing.session_system`
- `com.apple.selectivesharing.system`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.studentd-access`
- `com.apple.systemstatus.activityattribution`
- `com.apple.systemstatus.domains`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.timed`
- `com.apple.videoconference.allow-conferencing`
- `com.apple.wifi.autojoin`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wifi.priority.id`
- `com.apple.wifi.priority.internal`
- `com.apple.wifi.user_agent_join`
- `com.apple.wifip2pd`
- `com.apple.wlan.authentication`
- `fairplay-client`

</details>

## Management profile keys

- `allowAirPlayIncomingRequests (com.apple.applicationaccess)`: If false, disables incoming AirPlay requests, but not the rest of Control Center. Available since macOS 12.3. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.controlcenter` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.controlcenter.plist`

## Security history

- [CVE-2026-43756](https://support.apple.com/en-by/128071), fixed in macOS Sequoia 15.7.8: An app may be able to access user-sensitive data. Apple names the component Control Center, not this process.
- [CVE-2024-44271](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to record the screen without an indicator. Apple names the component Control Center, not this process.
- [CVE-2024-27869](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to record the screen without an indicator. Apple names the component Control Center, not this process.
- [CVE-2024-27875](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: Privacy Indicators for microphone or camera access may be attributed incorrectly. Apple names the component Control Center, not this process.

## Discussion elsewhere

1. [Menubar icon hidden on macOS Tahoe 26.5: NSStatusItem frame pushed off-screen (y=-17)](https://github.com/jundot/omlx/issues/1497) (GitHub, 2026-05-28): A menu bar icon placed off-screen after the update to macOS 26.5.
2. [macOS 26.5 / CodexBar 0.29.1: ControlCenter still turns CodexBar into an ephemeral status item even though "Allow in the Menu Bar" is enabled](https://github.com/steipete/CodexBar/issues/1169) (GitHub, 2026-05-26): Logs and a test app show how Control Center can hide a third-party icon.
3. [Control Center in macOS Always Using CPU](https://mjtsai.com/blog/2023/10/04/control-center-in-macos-always-using-cpu/) (mjtsai.com, 2023-10-04): Developer measurements that trace constant CPU use to the menu bar clock options.
4. [macOS 26 menu bar extra is created but off-screen](https://github.com/nextcloud/desktop/issues/10575) (GitHub, 2026-08-10): Several users report the same missing icon and list steps that did not help.
5. [Why is Control Center on Monterey listening on ports?](https://developer.apple.com/forums/thread/682332) (Apple Developer Forums): The original discussion of ports 5000 and 7000 and AirPlay Receiver.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ControlCenter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ControlCenter%3A%20&process=ControlCenter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ControlCenter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
