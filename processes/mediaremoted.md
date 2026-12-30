---
name: "mediaremoted"
summary: "Tracks which app is playing media and passes it play, pause, skip and volume commands."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/MediaRemote.framework/Support/mediaremoted"
kind: daemon
launchd_labels: ["com.apple.mediaremoted"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediaremoted

Tracks which app is playing media and passes it play, pause, skip and volume commands.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Now Playing in Control Center and the menu bar, Media keys on the keyboard, Headphone playback buttons, AirPlay playback controls |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mediaremoted](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaremoted%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaremoted%3A%20&process=mediaremoted) |

## What it does

Part of Apple's private MediaRemote framework, it reportedly receives commands from Control Center, media keys, headphone buttons and AirPlay devices. Its entitlements also cover Bluetooth, HomeKit, group sessions and nearby devices, which suggests a part in remote and shared playback.

**History.** Developers report that since macOS 15.4 (2025) it checks entitlements before sharing Now Playing data, which broke many third-party tools using the private framework. We found no Apple statement about this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediaremoted"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaRemote.framework/Support/mediaremoted`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.51 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.4 to 3.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.mediaremoted`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Now Playing would probably stop showing the current track and controlling playback. (inferred)
- Media keys and headphone buttons would probably stop reaching the playing app. (inferred)

## Why it gets busy

**Normal or not?** It runs even when nothing is playing, and launchd restarts it if it quits. The Apple copy runs as root from the MediaRemote.framework path with the signing identifier com.apple.mediaremoted.

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, media library, `kTCCServiceWillow`.
- **Entitlements:** 137, among them private user data (2), protected system storage (2), credentials and keys (2), kernel and hardware (5), Network and iCloud (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.mediaremoted`, `com.apple.aps.mediaremoted.dev`, `com.apple.mediacontrol.xpc`, `com.apple.mediaremoted.xpc`.
- **Network:** It can probably receive pushes from Apple, as its launchd job registers Apple Push Notification service names and it holds a push entitlement. NetMute, a firewall vendor, reported no network connections from it during checks on one macOS 26.6 Mac.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.security.ts.addressbook`

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-monitor`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.networkd_privileged`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.firewall`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.registration`, `com.apple.private.ids.session`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.BluetoothServices`, `com.apple.CompanionLink`, `com.apple.NeighborhoodActivityConduitService`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.RemoteDisplay`, `com.apple.RemoteDisplay.SessionState`, `com.apple.StatusKit.presence.clientID`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.appleidauthentication.defaultaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.airplay.receiver.mediaremote.services`, `com.apple.appletv.pbs.allow-screen-saver`, `com.apple.appletv.pbs.allow-wake`, `com.apple.appletv.pbs.mediaremote`, `com.apple.appletv.pbs.volume-control`, `com.apple.appprotectiond.guard.access`, `com.apple.appprotectiond.read.access`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.bluetooth.internal`, `com.apple.bluetooth.system`, `com.apple.callkit`, `com.apple.cdp.utility`, `com.apple.chrono.invalidate-timelines`, `com.apple.coreduetd.allow`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.group-session`, `com.apple.developer.homekit`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.intelligentrouting.recommendationservice`, `com.apple.itunescloudd.private`, `com.apple.itunesstored.private`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.usage_oracle`, `com.apple.managedconfiguration.feature-setting.allowRemoteAppPairing`, `com.apple.mediaremote.group-sessions`, `com.apple.mediaremote.nearby-device`, `com.apple.mediaremote.remote-control-discovery`, `com.apple.mediaremote.send-commands`, `com.apple.mediaremote.set-now-playing-app`, `com.apple.mediaremote.set-playback-state`, `com.apple.mediaremote.ui-control`, `com.apple.mediaremote.ui-server-connection`, `com.apple.multitasking.unlimitedassertions`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.nowplaying.remote-media-host`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.appintents.exception.allow-foreign-bundle-identifiers`, `com.apple.private.appintents.extension-host`, `com.apple.private.appintents.live-entities.write`, `com.apple.private.applemediaservices`, `com.apple.private.associated-domains`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.pruner`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.biome.writer`, `com.apple.private.copresence`, `com.apple.private.copresence.nearby-invitations`, `com.apple.private.copresence.system-activities`, `com.apple.private.coreaudio.borrowaudiosession.allow`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.homekit`, `com.apple.private.lockdown.finegrained-set`, `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`, `com.apple.private.musicd.client`, `com.apple.private.necp.policies`, `com.apple.private.nehelper.privileged`, `com.apple.private.octagon`, `com.apple.private.rtcreportingd`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.usernotifications.forwarding`, `com.apple.private.userprofiles.read`, `com.apple.proximitycontrol`, `com.apple.proximitycontrol.lockscreenControls`, `com.apple.rapport.SessionPaired`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.springboard-services`, `com.apple.security.ts.tmpdir`, `com.apple.sharing.ProximityClient`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.activateRemoteAlert`, `com.apple.springboard.hardware-button-service.background-event-consumption`, `com.apple.springboard.hardware-button-service.event-consumption`, `com.apple.springboard.launchapplications`, `com.apple.springboard.lockScreenContentAssertion`, `com.apple.springboard.remote-alert`, `com.apple.systemstatus.publisher.domains`, `com.apple.telephonyutilities.callservicesd`, `com.apple.wifi.manager-access`, `fairplay-client`, `platform-application`, `seatbelt-profiles`, `user-preference-read`

</details>

## launchd jobs

- `com.apple.mediaremoted` (daemon): `/System/Library/LaunchDaemons/com.apple.mediaremoted.plist`

## Security history

- [CVE-2025-31275](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: A sandboxed process may be able to launch any installed app. Apple names the component MediaRemote, not this process.
- [CVE-2024-54484](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to access user-sensitive data. Apple names the component MediaRemote, not this process.
- [CVE-2024-23279](https://support.apple.com/en-mk/120895), fixed in macOS Sonoma 14.4: An app may be able to access user-sensitive data. Apple names the component MediaRemote, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mediaremoted on Mac: MediaRemote Explained, Is It Safe?](https://www.netmute.com/blog/what-is-mediaremoted-mac) (NetMute, 2026-12-06): Signature, launchd, memory and network checks on one macOS 26.6 Mac, by a firewall app seller.
2. [Beware upgrading to MacOS 15.4 if you need "now playing" data?](https://forum.keyboardmaestro.com/t/beware-upgrading-to-macos-15-4-if-you-need-now-playing-data/40285) (Keyboard Maestro Forum, 2025-03-31): Automation developers discuss which tools the macOS 15.4 change affects, without naming the daemon.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- Its files on disk

## Discuss mediaremoted

Seen it use too much CPU, or know what is missing here? [Open an issue about mediaremoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaremoted%3A%20&process=mediaremoted) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaremoted%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediaremoted.md)
