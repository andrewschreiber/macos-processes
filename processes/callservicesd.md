---
name: "callservicesd"
summary: "Tracks call state on the Mac. FaceTime, relayed iPhone calls, and apps that use CallKit probably depend on it."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/TelephonyUtilities.framework/callservicesd"
kind: agent
launchd_labels: ["com.apple.telephonyutilities.callservicesd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# callservicesd

Tracks call state on the Mac. FaceTime, relayed iPhone calls, and apps that use CallKit probably depend on it.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/callservicesd)

## Why is callservicesd using so much CPU?

- Memory grew to several gigabytes after a moderately long FaceTime call, according to a macOS Monterey user in November 2021. ([eclecticlight.co](https://eclecticlight.co/2021/11/15/montereys-memory-leak-and-how-to-avoid-it/), reported)
- High CPU while Music was open. One Monterey user saw the process go away when Music quit and the load return when it reopened. ([forums.macrumors.com](https://forums.macrumors.com/threads/facetime-memory-leak.2321051/), reported, not rechecked)
- High CPU together with soagent. A 2015 bug report for Mac OS X 10.10.2 describes both often hanging at full load. ([openradar.appspot.com](https://www.openradar.appspot.com/20449610), reported, not rechecked)

## What you can do

- If CPU use stays high, try removing and re-adding the Google account in Internet Accounts settings. This helped some users on an older macOS version. **Risk:** That account's contacts, calendars and mail leave the Mac until you re-add it. Unsynced items could be lost. ([discussions.apple.com](https://web.archive.org/web/20261120145021/https://discussions.apple.com/thread/250717802), reported, not rechecked)
- If CPU use is high while Music is open, quit Music and check whether the load drops. This is a test from one user's report, not a confirmed fix. **Risk:** Playback stops. The load may return when Music reopens. ([forums.macrumors.com](https://forums.macrumors.com/threads/facetime-memory-leak.2321051/), reported, not rechecked)

## Is callservicesd a virus?

The genuine callservicesd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.TelephonyUtilities"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/TelephonyUtilities.framework/callservicesd`.

## Can I disable callservicesd?

- The system loses the daemon that maintains call state. (documented)
- FaceTime and iPhone calls on the Mac would probably fail or not ring. (inferred)
- Third-party calling apps that use CallKit would probably lose system call handling. (inferred)
- SharePlay and other group activities would probably stop working. (inferred)

**Supported way to turn it off.** FaceTime \> Settings \> General \> deselect Calls From iPhone. This stops only iPhone calls on the Mac, not the process or FaceTime calls.

## What does callservicesd do?

It runs as an agent for the logged-in user and has no configuration options; Apple says users should not run it by hand. Its launchd job registers services for CallKit, FaceTime wake messages, group activities and conversation accessibility.

**Starts.** On demand.

**Connected with.** FaceTime, Phone app, Calls from iPhone, SharePlay and group activities, Calling apps that use CallKit.

**History.** A 2015 bug report names it on OS X Yosemite 10.10.2. The man page is dated November 14, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 1.06 s in the first hour after startup |
| Wakeups, idle desktop | 12 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`, media library, microphone, `kTCCServiceMicrophoneInjection`, photos, `kTCCServiceWillow`.
- **Entitlements:** 164, among them private user data (6), protected system storage (5), credentials and keys (1), kernel and hardware (2), Network and iCloud (16). They show what it may do, not what it does.
- **Mach services:** 31, for example `com.apple.callkit.callcontrollerhost`, `com.apple.callkit.callsourcehost`, `com.apple.callkit.networkextension.messagecontrollerhost`.
- **Network:** Probably uses Apple's push notification service for incoming calls, inferred from its push entitlements and FaceTime wake services. No source listing hosts was found.

<details><summary>All 164 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.private.tcc.manager.get-identity-for-credential`
- `com.apple.security.personal-information.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.CallHistory`
- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.Voicemail`
- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.remotemanagementd`

**Credentials and keys**

- `com.apple.private.system-keychain`

**Kernel and hardware**

- `com.apple.private.hid.client.event-monitor`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.private.aps-client-cert-access`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.device-configuration.effective-configuration-ids.read`
- `com.apple.private.ids.firewall`
- `com.apple.private.ids.force-query-send-option-allowed`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.high-priority`
- `com.apple.private.ids.registration`
- `com.apple.private.ids.remoteurlconnection`
- `com.apple.private.ids.self-session`
- `com.apple.private.ids.session`
- `com.apple.private.ids.session-private`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `application-identifier`
- `com.apple.CallHistory.sync.allow`
- `com.apple.CallKit.call-directory`
- `com.apple.CallKit.call-directory.extension-host`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CompanionLink`
- `com.apple.FTLivePhotoService`
- `com.apple.FaceTime.CallLaunch`
- `com.apple.FaceTime.FTConversationService`
- `com.apple.FaceTime.NoPrompt`
- `com.apple.appletv.pbs.mediaremote`
- `com.apple.appletv.pbs.user-profiles`
- `com.apple.appletv.pbs.user-profiles.select`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.assistant.settings`
- `com.apple.backboardd.launchapplications`
- `com.apple.backboardd.proximityDetection`
- `com.apple.bluetooth.internal`
- `com.apple.bluetooth.system`
- `com.apple.callintelligenced`
- `com.apple.communicationtrustd`
- `com.apple.conversation-accessibility.required-host-entitlement`
- `com.apple.coreaudio.private.HasMicrophoneInjectionAccess`
- `com.apple.coreaudio.private.MicrophoneInjectionCanBypassMicMute`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coreduetd.knowledge`
- `com.apple.coremedia.allow-protected-content-playback`
- `com.apple.coremedia.captureassertionservice`
- `com.apple.coretelephony.Calls.allow`
- `com.apple.developer.conversation-accessibility`
- `com.apple.developer.group-session`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.duet.expertcenter.consumer`
- `com.apple.facetimemessagestored.service`
- `com.apple.feedbackd.remote-evaluation`
- `com.apple.frontboard.launchapplications`
- `com.apple.imagent`
- `com.apple.imagent.av`
- `com.apple.imsharedutilities.forceContactsOOP`
- `com.apple.linkd.transcript.privileged`
- `com.apple.messages.nicknames`
- `com.apple.multitasking.termination`
- `com.apple.multitasking.voipassertions`
- `com.apple.pegasus.backgroundPIPServiceEntitlement`
- `com.apple.private.CallHistory.read-write`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.allowed-bundle-identifiers`
- `com.apple.private.appintents.live-entities.write`
- `com.apple.private.appintents.transcript.donation-identifier-override`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.attentionawareness`
- `com.apple.private.attentionawareness.poll`
- `com.apple.private.attribution.explicitly-assumed-identities`
- `com.apple.private.audiotranscriptionanalysisclient`
- `com.apple.private.biome.read-write`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.carkit.dnd`
- `com.apple.private.copresence`
- `com.apple.private.coreaudio.borrowaudioapplication.allow`
- `com.apple.private.coreaudio.borrowaudiosession.allow`
- `com.apple.private.coremedia.interruptions.phonecallpriority.allow`
- `com.apple.private.corerecents`
- `com.apple.private.coreservices.canalwaysadvertise`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.coreservices.canopenactivity`
- `com.apple.private.coreservices.lsuseractivityd.LSAlwaysPick`
- `com.apple.private.coreservices.lsuseractivityd.bestappsuggestion`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.dmd.emergency-mode`
- `com.apple.private.dmd.policy`
- `com.apple.private.donotdisturb.behavior.resolution.client-identifiers`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.feedback.drafting`
- `com.apple.private.game-center`
- `com.apple.private.game-center.bypass-authentication`
- `com.apple.private.icfcallserver`
- `com.apple.private.imavcore.imavagent`
- `com.apple.private.imcore.imremoteurlconnection`
- `com.apple.private.interstellar.data-access`
- `com.apple.private.lockdown.finegrained-get`
- `com.apple.private.managed-settings.effective-read`
- `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`
- `com.apple.private.necp.match`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.notificationcenter.internalpushclient`
- `com.apple.private.notificationcenterui.alerts`
- `com.apple.private.replay-kit`
- `com.apple.private.rtcreportingd`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.screencapturekit.sharingsessionsystemui`
- `com.apple.private.screensharing.screenControl`
- `com.apple.private.screensharing.xpcaccepted`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sensitivecontentanalysis.client`
- `com.apple.private.speechtranslationclient`
- `com.apple.private.suggestions.contacts`
- `com.apple.private.translation`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.assertions.callservicesd`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-groups`
- `com.apple.security.device.bluetooth`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.mach-lookup.xpc-service-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.lockdownmode.read`
- `com.apple.security.temporary-exception.shared-preference.read-only`
- `com.apple.selectivesharing.session_system`
- `com.apple.siri.external_request`
- `com.apple.sirittsd.can-dump-audio`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.inCallPresentation`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.shortcutitems.fullaccess`
- `com.apple.springboard.statusbarstyleoverrides`
- `com.apple.symptom_diagnostics.report`
- `com.apple.systemstatus.activityattribution`
- `com.apple.systemstatus.publisher.domains`
- `com.apple.videoconference.allow-conferencing`
- `com.apple.visualvoicemail.client`
- `com.apple.wifi.manager-access`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.telephonyutilities.callservicesd` (agent): `/System/Library/LaunchAgents/com.apple.telephonyutilities.callservicesd.plist`

## Security history

- [CVE-2015-3785](https://support.apple.com/en-us/103562), fixed in OS X El Capitan 10.11: A local attacker can place phone calls without the user's knowledge when using Continuity. Apple names the component Telephony, not this process.

## Discussion elsewhere

1. [rdar://20449610: Mac OS X 10.10.2: soagent and callservicesd frequenly hang at 100% CPU Usage](https://www.openradar.appspot.com/20449610) (Open Radar, 2015): Public copy of a bug report to Apple about high CPU in callservicesd and soagent.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about callservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callservicesd%3A%20&process=callservicesd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callservicesd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
