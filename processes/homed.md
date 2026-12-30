---
name: "homed"
summary: "The home services daemon. It manages the state of your home and controls HomeKit accessories."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/HomeKitDaemon.framework/Support/homed"
kind: agent
launchd_labels: ["com.apple.homed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# homed

The home services daemon. It manages the state of your home and controls HomeKit accessories.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/homed)

## Why is homed using so much CPU?

- A corrupted home in iCloud. A developer saw homed and cloudd retry failed CloudKit fetches without a pause, causing constant activity and battery drain. ([developer.apple.com](https://developer.apple.com/forums/thread/756724), reported, not rechecked)
- Repeated changes to its CloudKit database files. One user on macOS 13.4 saw about 50% CPU while two BLECache files kept changing size. ([discussions.apple.com](https://web.archive.org/web/20261116110255/https://discussions.apple.com/thread/254922619), reported, not rechecked)

**Normal or not?** One reported sign of the iCloud fault is homed logging the same few errors in Console, in batches, every second, with constant high use on all devices of the account.

## What you can do

- If homed repeats the same CloudKit errors every second in Console on several devices, contact Apple. In one case, only an Apple engineer could remove the corrupted home from iCloud. **Risk:** Looking at the log changes nothing. If Apple removes a broken home, expect to lose its setup. ([developer.apple.com](https://developer.apple.com/forums/thread/756724), reported, not rechecked)
- Before you delete any HomeKit files, sign out of your Apple Account and check whether homed's CPU use drops, as a forum user suggested. **Risk:** Stops iCloud services on this Mac and can remove local copies of iCloud data. It did not help in the corrupted home case. ([discussions.apple.com](https://web.archive.org/web/20261116110255/https://discussions.apple.com/thread/254922619), reported, not rechecked)

## Is homed a virus?

The genuine homed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.homed"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/HomeKitDaemon.framework/Support/homed`.

## Can I disable homed?

- Control of HomeKit accessories from this Mac. (inferred)
- Probably also Matter features in apps on this Mac, because homed's launchd job provides the Matter services. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All (next to Saved to iCloud) \> Home. On macOS 14 or earlier, Home is under Apps Using iCloud. This turns off Home on this Mac. No source says that homed then stops running.

## What does homed do?

homed is a launchd agent for the logged-in user and is kept alive, so expect it even when the Home app is closed. Its launchd job offers HomeKit and Matter services to other processes, and its man page says it has no options and should not be run manually.

**Starts.** Restarted under conditions.

**Connected with.** Home app, HomeKit accessories, Matter accessories, Home in iCloud settings.

**History.** The man page is dated June 26, 2018.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 17 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 1.77 s in the first hour after startup |
| Wakeups, idle desktop | 8 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceLiverpool`, media library, `kTCCServiceWillow`.
- **Entitlements:** 152, among them private user data (4), protected system storage (2), credentials and keys (3), Network and iCloud (29). They show what it may do, not what it does.
- **Mach services:** 17, for example `com.apple.aps.homekit`, `com.apple.corespotlight.daemon.homekit`, `com.apple.homed.aps`.
- **Network:** It syncs home data with iCloud through CloudKit, as a developer's report shows, and its launchd job has Apple push notification services. Apple says a Mac can control accessories directly on the same Wi-Fi network, but remote control needs a home hub.

<details><summary>All 152 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.HomeKit`
- `com.apple.rootless.storage.coreduet_knowledge_store`

**Credentials and keys**

- `com.apple.private.system-keychain`
- `keychain-access-groups`
- `keychain-cloud-circle`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.developer.networking.get-preferred-thread-network-credentials`
- `com.apple.developer.networking.manage-thread-network-credentials`
- `com.apple.icloud.fmfd.access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.aps-environment`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.ids.activity.monitor`
- `com.apple.private.ids.firewall`
- `com.apple.private.ids.link-preferences`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.registration`
- `com.apple.private.ids.remotecredentials`
- `com.apple.private.ids.report-spam-message`
- `com.apple.private.ids.self-session`
- `com.apple.private.ids.session`
- `com.apple.private.ids.session-private`
- `com.apple.private.threadnetwork`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `application-identifier`
- `com.apple.BTServer.appleMfgDataScanner`
- `com.apple.CompanionLink`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.DiagnosticExtensions.extensionHost`
- `com.apple.IPConfiguration.get-information`
- `com.apple.MFAAuthentication`
- `com.apple.PairingManager.HomeKit`
- `com.apple.PairingManager.Read`
- `com.apple.StatusKit.presence.clientID`
- `com.apple.SystemConfiguration.SCPreferences-read-access`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accessoryupdater.uarp`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.accounts.appleidauthentication.defaultaccess`
- `com.apple.accounts.idms.fullaccess`
- `com.apple.application-identifier`
- `com.apple.assistant.client`
- `com.apple.authkit.client.internal`
- `com.apple.authkit.client.private`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.avfoundation.allows-access-to-device-list`
- `com.apple.avfoundation.allows-set-output-device`
- `com.apple.bluetooth.system`
- `com.apple.chrono.controls`
- `com.apple.chrono.invalidate-timelines`
- `com.apple.chronoservices`
- `com.apple.communicationtrustd`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coremedia.endpointremotecontrolsession.xpc`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.developer.homekit.background-mode`
- `com.apple.familycircle.agent`
- `com.apple.findmy.findmylocate.friendshipservice`
- `com.apple.findmy.findmylocate.locationservice`
- `com.apple.findmy.findmylocate.settings`
- `com.apple.frontboard.app-badge-value-access`
- `com.apple.itunesstored.private`
- `com.apple.linkd.transcript.privileged`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.place_inference`
- `com.apple.locationd.significant_region`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.mediaremote.device-info`
- `com.apple.mediaremote.remote-control-discovery`
- `com.apple.mkb.usersession.info`
- `com.apple.modelmanager.inference`
- `com.apple.multitasking.unlimitedassertions`
- `com.apple.private.AppleMediaServices`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.appintents.transcript.donation-identifier-override`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assistant.security`
- `com.apple.private.assistant.settings`
- `com.apple.private.biome.read-write`
- `com.apple.private.cloudtelemetry`
- `com.apple.private.corespotlight.bundleid`
- `com.apple.private.ctr.thread`
- `com.apple.private.familycircle`
- `com.apple.private.fillmore.getTriggerStats`
- `com.apple.private.fillmore.provideEmac`
- `com.apple.private.fillmore.startFWUpdate`
- `com.apple.private.fillmore.startPairing`
- `com.apple.private.fillmore.stopFWUpdate`
- `com.apple.private.fillmore.stopPairing`
- `com.apple.private.fillmore.threadLeave`
- `com.apple.private.fillmore.threadStart`
- `com.apple.private.get-system-corpse`
- `com.apple.private.home.hindsight.read`
- `com.apple.private.home.hindsight.write`
- `com.apple.private.homekit`
- `com.apple.private.homekit.homecommsd`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.mDNSResponder.shared-assist-cache`
- `com.apple.private.memorystatus`
- `com.apple.private.octagon`
- `com.apple.private.rtcreportingd`
- `com.apple.private.siri.external_request`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.proactive.eventtracker`
- `com.apple.rapport.Client`
- `com.apple.runningboard.process-state`
- `com.apple.securebackupd.access`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.sysctl.read-write`
- `com.apple.security.system-groups`
- `com.apple.security.ts.tmpdir`
- `com.apple.sharing.Client`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Session`
- `com.apple.shortcuts.home-resident`
- `com.apple.springboard.application-removability.proxy`
- `com.apple.springboard.launchapplications`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.srp-mdns-proxy.proxy`
- `com.apple.symptom_diagnostics.report`
- `com.apple.tailspin.dump-output`
- `com.apple.uarp`
- `com.apple.uarp.endpoint.transport`
- `com.apple.videoconference.allow-conferencing`
- `com.apple.wifi.manager-access`
- `com.apple.wlan.authentication`
- `fairplay-client`
- `seatbelt-profiles`
- `user-preference-read`

</details>

## Files

- `~/Library/HomeKit/core.sqlite`: The main HomeKit database. A developer reports that it is a Core Data store and that Terminal needs Full Disk Access to open it. ([source](https://community.home-assistant.io/t/homekit-extractor-export-your-entire-homekit-setup-including-shortcut-automations-to-home-assistant/994062))
- `~/Library/HomeKit/BLECache`: A user found core-cloudkit.sqlite-wal and core-cloudkit-shared.sqlite-wal here. After deletion they came back at the next restart. ([source](https://web.archive.org/web/20261116110255/https://discussions.apple.com/thread/254922619))

## launchd jobs

- `com.apple.homed` (agent): `/System/Library/LaunchAgents/com.apple.homed.plist`

## Security history

- [CVE-2020-9978](https://support.apple.com/103052), fixed in Security Update 2020-001 Catalina, Security Update 2020-007 Mojave: An attacker in a privileged network position may be able to unexpectedly alter application state. Apple names the component HomeKit, not this process.

## Discussion elsewhere

1. [Bricked com.apple.homekit.config CloudKit container](https://developer.apple.com/forums/thread/756724) (Apple Developer Forums, 2024-06): Traces constant homed activity to a corrupted home in iCloud, with failed attempts and Apple's final fix.
2. [homed service using 50% of CPU](https://web.archive.org/web/20261116110255/https://discussions.apple.com/thread/254922619) (Apple Community, archived copy): A macOS 13.4 user ties high CPU use to two CloudKit database files. A reply suggests signing out first.
3. [Daily com.apple.homed.plist corruption on 2017 iMac with Ventura](https://web.archive.org/web/20261120160026/https://discussions.apple.com/thread/256171356) (Apple Community, 2025-10-23, archived copy): Reports a homed preference file that is corrupted at the same time each day on macOS 13.7.8.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about homed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=homed%3A%20&process=homed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22homed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
