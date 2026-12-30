---
name: "AccessibilityUIServer"
summary: "Probably shows interface elements for macOS accessibility features and runs some background work. An Apple engineer ties its microphone use to Vocal Shortcuts."
summary_basis: inferred
path: "/System/Library/CoreServices/AccessibilityUIServer.app/Contents/MacOS/AccessibilityUIServer"
kind: angel
launchd_labels: ["com.apple.AccessibilityUIServer"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AccessibilityUIServer

Probably shows interface elements for macOS accessibility features and runs some background work. An Apple engineer ties its microphone use to Vocal Shortcuts.

macOS 26, 27 · Macs and VMs · angel, runs as mobile

[Web page with charts](https://usesour.com/docs/macos/accessibilityuiserver)

## Why it gets busy

- Vocal Shortcuts is on and keeps the microphone in use to listen for phrases, according to an Apple engineer in an iOS 18 beta thread. ([developer.apple.com](https://developer.apple.com/forums/thread/759055), documented, not rechecked)
- One macOS Sequoia 15.0 user said microphone use returned at each boot, even with the option off and no shortcut set up. ([developer.apple.com](https://developer.apple.com/forums/thread/759055), reported, not rechecked)

**Normal or not?** An orange dot next to the Control Center icon is expected while Vocal Shortcuts listens; Apple says audio is processed on the device. Microphone use with Vocal Shortcuts off matches a bug report from macOS Sequoia 15.0.

## What you can do

- If it holds the microphone, turn off System Settings \> Accessibility \> Speech \> Vocal Shortcuts, as an Apple engineer suggested for the same symptom on an iOS 18 beta. **Risk:** Spoken shortcuts stop working. One Sequoia 15.0 user said the problem returned at boot. ([developer.apple.com](https://developer.apple.com/forums/thread/759055), documented, not rechecked)
- If there is no off switch, create one vocal shortcut to make it appear, then turn the feature off, as users reported in an iOS 18 beta thread. **Risk:** The microphone listens until you turn it off. ([developer.apple.com](https://developer.apple.com/forums/thread/759055), reported, not rechecked)

## Is AccessibilityUIServer a virus?

The genuine AccessibilityUIServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AccessibilityUIServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/AccessibilityUIServer.app/Contents/MacOS/AccessibilityUIServer`.

## Can I disable AccessibilityUIServer?

- Vocal Shortcuts would probably stop responding, because it uses the microphone through this process. (inferred)

**Supported way to turn it off.** System Settings \> Accessibility \> Speech \> Vocal Shortcuts turns off only that feature, not the whole process.

## What does AccessibilityUIServer do?

This Apple app bundle in CoreServices links SwiftUI, AppKit and private accessibility frameworks, and has entitlements for sound recognition, name recognition, Personal Voice, system audio taps and speech services. That suggests it serves several features but does not prove they are in use, and no Apple page found describes its full role.

**Starts.** On demand.

**Connected with.** Vocal Shortcuts, Accessibility settings.

**History.** A September 2024 forum post reports it on macOS Sequoia 15.0. In October 2025 a macOS Tahoe user reported "Accessibility UI Server has no window" at every boot. Its first appearance on the Mac is not known.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 14 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.37 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, contacts, camera, `kTCCServiceFaceID`, keyboard and mouse events, media library, microphone, `kTCCServiceMicrophoneInjection`, `kTCCServiceMotion`, photos, sending keyboard and mouse events, `kTCCServiceSpeechRecognition`, `kTCCServiceVoiceBanking`.
- **Entitlements:** 199, among them private user data (2), protected system storage (2), credentials and keys (1), kernel and hardware (12), Network and iCloud (17). They show what it may do, not what it does.
- **Mach services:** `com.apple.AccessibilityUIServer`, `com.apple.aps.AccessibilityUIServer`, `com.apple.usernotifications.delegate.com.apple.accessibility.NameRecognitionNotifications`.

<details><summary>All 199 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.allow.overridable`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.private.security.storage.universalaccess`

**Credentials and keys**

- `com.apple.private.LocalAuthentication.Storage.Preboard`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.hid.transport.user-access`
- `com.apple.private.hid.client.admin`
- `com.apple.private.hid.client.event-dispatch`
- `com.apple.private.hid.client.event-filter`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.client.service-protected`
- `com.apple.private.hid.manager.client`
- `com.apple.private.iokit.nvram-write-access`
- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.developer.networking.multicast`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.serviceNameForContainerMap`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.device-configuration.effective-configuration-ids.read`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.nearby`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `FairPlay-Classic-Client`
- `application-identifier`
- `com.apple.AXMediaUtilitiesService-access`
- `com.apple.BackBoard.global-mouse-events`
- `com.apple.CommCenter.fine-grained`
- `com.apple.Pasteboard.background-access`
- `com.apple.Pasteboard.trusted-authentication-message-request`
- `com.apple.QuartzCore.displayable-context`
- `com.apple.QuartzCore.global-capture`
- `com.apple.QuartzCore.occlusion-override`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.SoundAnalysis.AccessibilitySoundActions`
- `com.apple.SoundAnalysis.AccessibilitySoundRecognition`
- `com.apple.SoundAnalysis.AllAnalysisRequests`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accessibility.AccessibilityPersonalVoiceUsageOverride`
- `com.apple.accessibility.AccessibilityUIServer`
- `com.apple.accessibility.HearingMLHelperService-access`
- `com.apple.accessibility.SpeakThisServices`
- `com.apple.accessibility.api`
- `com.apple.accessibility.axassets`
- `com.apple.accessibility.entitled.guidedaccess.enable`
- `com.apple.accessibility.guest-pass.client`
- `com.apple.accessibility.image-explorer.client`
- `com.apple.accessibility.namerecognition.client`
- `com.apple.accessibility.physicalinteraction.client`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.application-identifier`
- `com.apple.assistant.client`
- `com.apple.assistant.dictation.prerecorded`
- `com.apple.audio.allows.mix.to.uplink`
- `com.apple.authkit.client.private`
- `com.apple.backboard.client`
- `com.apple.backboardd.excludeZoomContextsFromHitTesting`
- `com.apple.backboardd.hitTestContextCategory`
- `com.apple.backlight.backlightaccess`
- `com.apple.backlight.disable_wake_gesture_assertion`
- `com.apple.backlight.force_active_assertion`
- `com.apple.backlight.performrequest`
- `com.apple.backlight.prevent_idle_assertion`
- `com.apple.backlight.unlimited_backlight_assertion`
- `com.apple.bannerkit.post`
- `com.apple.bluetooth.system`
- `com.apple.clarityboard.shows-scene`
- `com.apple.coreaudio.CanTapTelephony`
- `com.apple.coreaudio.allow-opus-codec`
- `com.apple.coreaudio.app-tap`
- `com.apple.coreaudio.private.HasMicrophoneInjectionAccess`
- `com.apple.coreaudio.private.MicrophoneInjectionCanBypassMicMute`
- `com.apple.coreaudio.private.SystemWideTap`
- `com.apple.coreaudio.register-internal-aus`
- `com.apple.corespeech.corespeechd.xpc`
- `com.apple.corespeech.supportheysiriwhenrecord`
- `com.apple.developer.declared-age-range`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.developer.user-fonts`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.generativeexperiences.generativeexperiencessession`
- `com.apple.generativeexperiences.summarization`
- `com.apple.idle-timer-services`
- `com.apple.locationd.activity`
- `com.apple.managedconfiguration.profiled-access`
- `com.apple.mkb.usersession.info`
- `com.apple.mkb.usersession.keybagopaquedata`
- `com.apple.modelmanager.inference`
- `com.apple.multitasking.unlimitedassertions`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.private.MagnifierAngel.client`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.ShazamKit`
- `com.apple.private.SkyLight.accessibility.ui`
- `com.apple.private.acccessibility.motionTrackingClient`
- `com.apple.private.accessibility.visuals`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.activitykit.ephemeralActivityRequester`
- `com.apple.private.application-service-browse`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.automatic-assessment-configuration.restrictor`
- `com.apple.private.biome.read-write`
- `com.apple.private.biometrickit.allow-connect`
- `com.apple.private.biometrickit.allow-match`
- `com.apple.private.controlcenter.service.moduleidentifiers`
- `com.apple.private.coreaudio.mxsessionPropertyPipe`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.device-configuration.provider.allowed-provider-ids`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.feedback.drafting`
- `com.apple.private.feedbacklogger`
- `com.apple.private.icfcallserver`
- `com.apple.private.mediaexperience.bypassmicrophoneinactiveusecheck.allow`
- `com.apple.private.mediaexperience.setsilentmode.allow`
- `com.apple.private.mediaexperience.startrecordinginthebackground.allow`
- `com.apple.private.mediaexperience.suppressrecordingstatetosystemstatus`
- `com.apple.private.mediaexperience.systemauthenticationstate.allow`
- `com.apple.private.mediaexperience.systemcontroller.allowappstoinitiateplayback`
- `com.apple.private.mediaexperience.useindependentinputaudioresourcesession`
- `com.apple.private.replay-kit`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sessionkit.custom-platter-target`
- `com.apple.private.sessionkit.permitMultipleProcessInputs`
- `com.apple.private.sessionkit.sessionRequest`
- `com.apple.private.skylight.event-tap.direct-touch`
- `com.apple.private.skylight.unconditional-activation`
- `com.apple.private.sociallayer.accessibility`
- `com.apple.private.sociallayer.highlights`
- `com.apple.private.sysdiagnose`
- `com.apple.private.ubiquity-additional-kvstore-identifiers`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.runningboard.AccessibilityUIServer`
- `com.apple.runningboard.VoiceOver`
- `com.apple.runningboard.accessibility`
- `com.apple.runningboard.assertions.angeltarget`
- `com.apple.runningboard.endowment-originator`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.application-group`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.mach-lookup.local-name`
- `com.apple.security.exception.mach-register.global-name`
- `com.apple.security.exception.mach-register.local-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-container`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.ts.asset-access`
- `com.apple.security.ts.daemon-container`
- `com.apple.security.ts.tmpdir`
- `com.apple.security.ts.xpc-service-name`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.sharing.Session`
- `com.apple.siri.VoiceShortcuts.xpc`
- `com.apple.siri.activation`
- `com.apple.siri.activation.service`
- `com.apple.springboard.SystemUIScene`
- `com.apple.springboard.activateRemoteAlert`
- `com.apple.springboard.hardware-button-service.event-consumption`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.remote-alert`
- `com.apple.springboard.statusbarstyleoverrides`
- `com.apple.systemstatus.domains`
- `com.apple.systemstatus.publisher.domains`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.uikit.UISApplicationInitializationContextAlwaysVend`
- `com.apple.vfx-provider`
- `com.apple.voicebanking.services`
- `com.apple.voiceservices.tts.customvoice`
- `com.apple.wifip2pd`
- `inter-app-audio`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.AccessibilityUIServer` (angel): `/System/Library/LaunchAngels/com.apple.AccessibilityUIServer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [AccessibilityUIServer has microphone locked](https://developer.apple.com/forums/thread/759055) (Apple Developer Forums, 2024-07): An Apple engineer names Vocal Shortcuts as the likely cause. Users confirm it, and one reports the bug on Sequoia.
2. [Accessibility UI Server](https://www.mail-archive.com/macvisionaries@googlegroups.com/msg197750.html) (MacVisionaries mailing list, 2025-10-26): A separate report of the Tahoe startup message, with four replies.
3. [Accessibility window appears after logging into Mac OS Tahoe](https://www.applevis.com/forum/macos-mac-apps/accessibility-window-appears-after-logging-mac-os-tahoe) (AppleVis): VoiceOver users discuss an empty window announced after login on Tahoe.
4. [AccessibilityUIServer](https://developer.apple.com/forums/thread/760698) (Apple Developer Forums, 2024-07): A user finds that the off switch appears only after adding a command. The device is not stated.

## What is missing

Result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AccessibilityUIServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AccessibilityUIServer%3A%20&process=AccessibilityUIServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AccessibilityUIServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
