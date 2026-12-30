---
name: "HomeWidget"
summary: "Probably runs the Home app's widgets for viewing and controlling smart home accessories."
summary_basis: inferred
path: "/System/Applications/Home.app/Contents/PlugIns/HomeWidget.appex/Contents/MacOS/HomeWidget"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# HomeWidget

Probably runs the Home app's widgets for viewing and controlling smart home accessories.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Home app, Home widgets on the desktop, Home widgets in Notification Center, HomeKit accessories |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about HomeWidget](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HomeWidget%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HomeWidget%3A%20&process=HomeWidget) |

## What it does

This app extension inside Apple's Home app links WidgetKit, HomeKit, AppIntents and HomeWidgetIntents, and its signing identifier ends in "Interactive", which fits widgets with clickable controls. Apple's guide to Home widgets does not name this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Home.HomeWidget.Interactive"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Home.app/Contents/PlugIns/HomeWidget.appex/Contents/MacOS/HomeWidget`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 12 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.3 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Home widgets on the desktop and in Notification Center would probably stop updating or responding. (inferred)

## What you can do

- Remove Home widgets you do not use. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. In Notification Center, Control-click the widget and choose Remove Widget. **Risk:** You lose that widget's quick access to accessories. Apple does not say whether this stops HomeWidget. ([documented](https://support.apple.com/108996))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, camera, `kTCCServiceFaceID`, media library, microphone, photos, `kTCCServicePhotosAdd`, `kTCCServiceWillow`.
- **Entitlements:** 123, among them private user data (4), protected system storage (3), credentials and keys (2), kernel and hardware (1), Network and iCloud (9). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow-or-regional-prompt`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.Home`, `com.apple.private.security.storage.HomeKit`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Credentials and keys:** `com.apple.keystore.device`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`

**Network and iCloud:** `com.apple.developer.icloud-services`, `com.apple.networkrelay.deviceMonitor`, `com.apple.networkrelay.devices.read`, `com.apple.networkrelay.devices.write`, `com.apple.private.ids.messaging`, `com.apple.private.ids.self-session`, `com.apple.private.ids.session`, `com.apple.private.ids.session-private`, `com.apple.security.network.client`

**Other:** `CARAppHidden`, `CARCapableApp`, `com.apple.CompanionLink`, `com.apple.Contacts.database-allow`, `com.apple.CoreRoutine.Application`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.DistributedTimers`, `com.apple.HomePlatformSettingsUI.CarrySettings`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.appleidauthentication.defaultaccess`, `com.apple.assistant.dictation.prerecorded`, `com.apple.assistant.settings`, `com.apple.authkit.client.internal`, `com.apple.authkit.client.private`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.captive.private`, `com.apple.coreaudio.CanRecordPastData`, `com.apple.coreaudio.CanRecordWithoutSessionActivation`, `com.apple.coreaudio.register-internal-aus`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.people`, `com.apple.coremedia.endpointremotecontrolsession.xpc`, `com.apple.developer.homekit`, `com.apple.extensionkit.host.extension-point-identifiers`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.intelligentrouting.recommendationservice`, `com.apple.intents.extension.discovery`, `com.apple.itunesstored.private`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.managedconfiguration.profiled.configurationprofiles`, `com.apple.mediaremote.send-commands`, `com.apple.mediasetupd.client`, `com.apple.mkb.usersession.info`, `com.apple.mobilemail`, `com.apple.multitasking.systemappassertions`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.nfcd.session.reader.internal`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents-bundle-absolute-paths`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.corerecents`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corespotlight.internal`, `com.apple.private.corewifi.readonly`, `com.apple.private.homeenergy`, `com.apple.private.homekit.allow-secure-access`, `com.apple.private.homekit.cameraclips`, `com.apple.private.homekit.diagnostics`, `com.apple.private.homekit.home-location`, `com.apple.private.homekit.location`, `com.apple.private.homekit.person-manager`, `com.apple.private.homekit.shortcuts-automation-access`, `com.apple.private.homekit.wallet-key`, `com.apple.private.ind.client`, `com.apple.private.mobileinstall.xpc-services-enabled`, `com.apple.private.persona.read`, `com.apple.private.rtcreportingd`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.security.system-application`, `com.apple.private.seeding.client`, `com.apple.private.suggestions.contacts`, `com.apple.proactive.eventtracker`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.terminateprocess`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.sharing.Client`, `com.apple.sharing.DeviceDiscovery`, `com.apple.sharing.Session`, `com.apple.shortcuts.background-running`, `com.apple.soundscapes.picker`, `com.apple.springboard-ui.client`, `com.apple.springboard.launchapplications`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.remote-alert`, `com.apple.springboard.shortcutitems.customimage`, `com.apple.videoconference.allow-conferencing`, `com.apple.voicetrigger.voicetriggerservice`, `com.apple.wifi.eap-nearby-device-setup-config-copy`, `com.apple.wifi.manager-access`, `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS Home app widget being hobbled](https://forums.macrumors.com/threads/macos-home-app-widget-being-hobbled.2445898) (MacRumors Forums, 2024-12): A user reports the Mac Home widget lost HomePod and TV controls after macOS 15.1.
2. [Home User Guide: Home widgets on Mac](https://support.apple.com/guide/home/hme6db81f25b/8.0/mac/14.0) (Apple Support): Apple's steps for adding Home widgets to the desktop and Notification Center, which work without opening Home.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss HomeWidget

Seen it use too much CPU, or know what is missing here? [Open an issue about HomeWidget](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HomeWidget%3A%20&process=HomeWidget) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HomeWidget%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/homewidget.md)
