---
name: "audioaccessoryd"
summary: "Handles AirPods and other audio accessories for the logged-in user, including automatic switching between a Mac and an iPhone."
summary_basis: reported
path: "/System/Library/CoreServices/audioaccessoryd"
kind: agent
launchd_labels: ["com.apple.BTServer.cloudpairing"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# audioaccessoryd

Handles AirPods and other audio accessories for the logged-in user, including automatic switching between a Mac and an iPhone.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/audioaccessoryd)

## Why is audioaccessoryd using so much CPU?

- AirPods are connected to a Mac and an iPhone, and it keeps comparing which should own them. One user on a macOS 27.0 beta counted 773 routing log lines in 15 minutes on an idle Mac. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/issues/28), reported)
- Two users are logged in at once. On one Intel iMac with macOS 15.8.3, the two copies kept displacing each other's connection, keeping coreaudiod busy. ([github.com](https://github.com/InsaneArts/atlas/issues/107), reported)
- No user is logged in, so this agent is not running, and audiomxd retries the connection without a pause. audiomxd and configd use the CPU. Reported on macOS 27.3. ([developer.apple.com](https://developer.apple.com/forums/thread/865453), reported)

**Normal or not?** One copy per logged-in user is expected, started at login and kept alive by launchd. With no logged-in user, "audioaccessoryd died" in the log can come from the audiomxd retry loop, not a crash.

## What you can do

- If AirPods move to the Mac when you do not want it, open System Settings \> Bluetooth, click the Info button next to the AirPods, and set them to connect only when last connected to this Mac. **Risk:** No automatic switching to this Mac. ([support.apple.com](https://support.apple.com/guide/mac-help/mchlb49d4552/mac), documented)
- If audiomxd and configd loop on a headless Mac and the log says "audioaccessoryd died", log in at the console, then lock the screen instead of logging out. **Risk:** A user session stays open. One user confirmed the effect, over about 20 seconds only. ([developer.apple.com](https://developer.apple.com/forums/thread/865453), reported)
- If AirPods connect but do not appear as an audio device, put them in the case, close it, and take them out again. **Risk:** AirPods audio stops briefly. One user's workaround on macOS 27.0 beta; does not remove the cause. ([github.com](https://github.com/jizhi0v0/macos27-beta-issues/issues/28), reported)

## Is audioaccessoryd a virus?

The genuine audioaccessoryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudpaird"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/audioaccessoryd`.

## Can I disable audioaccessoryd?

- audiomxd cannot deliver its Bluetooth audio routing updates, and on some macOS versions retries without a pause, using a lot of CPU. ([developer.apple.com](https://developer.apple.com/forums/thread/865453), reported)
- Automatic switching of AirPods between this Mac and other Apple devices probably stops. (inferred)
- Mute actions from AirPods probably no longer reach the Mac, because this process sends the mute notification. (inferred)

**Supported way to turn it off.** System Settings \> Bluetooth \> Info button next to the AirPods \> Connect to This Mac \> When Last Connected to This Mac. This turns off automatic switching for those AirPods. It does not stop the process.

## What does audioaccessoryd do?

Logs published by users show it scoring what each device plays to decide which owns the AirPods. Its signing identifier, launchd job name and CloudKit entitlements suggest that it also shares Bluetooth pairings through iCloud.

**Starts.** At login, restarted under conditions.

**Connected with.** AirPods automatic switching, Connect to This Mac setting for AirPods, Mute and unmute from AirPods, Bluetooth accessory notifications.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, `kTCCServiceBluetoothPeripheral`, calendars, keyboard and mouse events, `kTCCServiceLiverpool`, `kTCCServiceMotion`, `kTTCServiceBluetoothPeripheral`.
- **Entitlements:** 125, among them private user data (6), protected system storage (3), credentials and keys (2), kernel and hardware (11), Network and iCloud (15). They show what it may do, not what it does.
- **Mach services:** 13, for example `com.apple.AccessoryServices`, `com.apple.AudioAccessoryServices`, `com.apple.BTServer.cloudpairing`.
- **Network:** Its entitlements and Mach services point to Apple Push Notification service and iCloud (CloudKit), probably to share pairing data between devices. No source listing its actual connections was found.

<details><summary>All 125 entitlements</summary>

**Private user data**

- `com.apple.private.healthkit`
- `com.apple.private.healthkit.authorization_bypass`
- `com.apple.private.healthkit.feature-availability.read-any`
- `com.apple.private.healthkit.read_authorization_override`
- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.calendars`

**Protected system storage**

- `com.apple.private.security.storage.SoundProfileAsset`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.shortcuts`

**Credentials and keys**

- `com.apple.keystore.device`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.hid.heartrate-access`
- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.hid.manager.user-access-protected`
- `com.apple.hid.system.fast-path-motion-event-privileged`
- `com.apple.private.hid.client.event-dispatch`
- `com.apple.private.hid.client.event-filter`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.client.motion-event-privileged`
- `com.apple.private.hid.client.service-protected`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.device-uuid`
- `com.apple.private.ids.identityservicesd`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.registration`
- `com.apple.security.network.client`
- `com.apple.security.ts.cloudkit-client`

**Other**

- `application-identifier`
- `com.apple.AccessorySensorManager`
- `com.apple.AudioAccessoryServices`
- `com.apple.AudioAccessorySystemStateService`
- `com.apple.BluetoothUIService`
- `com.apple.CompanionLink`
- `com.apple.DeviceAccess`
- `com.apple.DeviceAccess.private`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.account.AppleAccount`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.appleidauthentication.fullaccess`
- `com.apple.accounts.applicationidfrompid`
- `com.apple.appletv.pbs.user-profiles`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.cards.all-access`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.accessory-transport-extension`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.healthkit`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.feedbackd.client-forms`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.imagent`
- `com.apple.locationd.activity`
- `com.apple.locationd.pedestrianfencemanager`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.nearbyd.xpc`
- `com.apple.nearbyinteraction.background`
- `com.apple.powerui.smartcharging`
- `com.apple.powerui.smartcharging.AudioAccessory`
- `com.apple.private.AccessorySensorManager`
- `com.apple.private.MagnifierAngel.client`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.attentionawareness`
- `com.apple.private.attentionawareness.poll`
- `com.apple.private.attentionawareness.samplewhileabsent`
- `com.apple.private.biome.writer`
- `com.apple.private.coreaudio.borrowaudioapplication.allow`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.coreaudio.mxsessionPropertyPipe`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.iaaccounts`
- `com.apple.private.nearbyinteraction.device-presence`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.power.notifications`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-groups`
- `com.apple.security.ts.application-group-support`
- `com.apple.security.ts.identity-services-client`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.play-audio`
- `com.apple.security.ts.play-media`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.tmpdir`
- `com.apple.sharing.Client`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Services`
- `com.apple.sharing.Session`
- `com.apple.shortcuts.background-running`
- `com.apple.shortcuts.stepwise-execution`
- `com.apple.siri.external_request`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.private.physicalButtonTargetMonitor`
- `com.apple.springboard.remote-alert`
- `com.apple.systemstatus.domains`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.wirelessproxd-disable-scans`
- `com.apple.wirelessproxd-proximity-pairing-scan`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.BTServer.cloudpairing` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.cloudpaird.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\`audiomxd\` consuming CPU after macOS 27.3 update](https://developer.apple.com/forums/thread/865453) (Apple Developer Forums, 2026-12): Logs, stack and tested workarounds for the loop with no logged-in user.
2. [Hardware (macOS): Which Mac audio takes the AirPods from the iPhone, and what does the Mac send when its playback stops?](https://github.com/mhijazi1/librepods/issues/257) (GitHub, 2026-11-09): Timed tests of which Mac sounds take AirPods from a playing iPhone.
3. [Hardware: What does macOS do with AirPods ownership when 'Connect to This Mac' changes right after playback stops?](https://github.com/mhijazi1/librepods/issues/255) (GitHub, 2026-11-09): Logs of what the Connect to This Mac setting changes.
4. [macos-audiomxd-governor-bugfix](https://github.com/je4yfc/macos-audiomxd-governor-bugfix) (GitHub): Explains the earlier loop, which the author says macOS 26.6.1 fixed.
5. [Feature request: Detect competing audioaccessoryd connections that keep coreaudiod busy across logins](https://github.com/InsaneArts/atlas/issues/107) (GitHub, 2026-12-19): Measurements of two user sessions whose copies compete.

## What is missing

Result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about audioaccessoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=audioaccessoryd%3A%20&process=audioaccessoryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22audioaccessoryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
