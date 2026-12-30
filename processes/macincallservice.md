---
name: "MacInCallService"
summary: "Probably shows the Mac's FaceTime and phone call interface, such as incoming and active call screens. Apple does not document it."
summary_basis: inferred
path: "/System/Library/CoreServices/MacInCallService.app/Contents/MacOS/MacInCallService"
kind: app
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MacInCallService

Probably shows the Mac's FaceTime and phone call interface, such as incoming and active call screens. Apple does not document it.

| | |
|---|---|
| Kind | app |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | FaceTime, Phone app |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about MacInCallService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MacInCallService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MacInCallService%3A%20&process=MacInCallService) |

## What it does

This CoreServices app bundle, with no launchd job found, links UIKit and Apple's private ConversationKit and FaceTimeMac frameworks, which suggests a call interface rather than a pure background daemon. Its entitlements cover call history, contacts, FaceTime messages, ringtones and call directory data; no public page describing it was found, so its exact split of work with FaceTime and callservicesd is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.InCallService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/MacInCallService.app/Contents/MacOS/MacInCallService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars, camera, microphone, reminders.
- **Entitlements:** 176, among them private user data (9), protected system storage (2), credentials and keys (1), kernel and hardware (3), Network and iCloud (13). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.has-adopted-modern-request-access-methods`, `com.apple.private.contacts`, `com.apple.private.contactsui`, `com.apple.private.contactsui.channel-in-process-override`, `com.apple.private.healthkit.medicaliddata`, `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`, `com.apple.private.security.storage.MessagesMetaData`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch.internal`, `com.apple.private.iokit.darkwake-control`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.icloud.fmfd.access`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.ids.identityservicesd`, `com.apple.private.ids.idquery-cache`, `com.apple.private.ids.idsquery`, `com.apple.private.ids.messaging`, `com.apple.private.ids.registration`, `com.apple.private.ids.registration-control`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `SBStarkCapable`, `abs-client`, `com.apple.AudioAccessoryAssetManagement`, `com.apple.AutoWake-write-access`, `com.apple.CallHistory.sync.allow`, `com.apple.CallKit.call-directory`, `com.apple.CommCenter.fine-grained`, `com.apple.Contacts.database-allow`, `com.apple.FTLivePhotoService`, `com.apple.FaceTime.NoPrompt`, `com.apple.QuartzCore.display-state`, `com.apple.QuartzCore.global-capture`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.UIKit.vends-view-services`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.authkit.client.private`, `com.apple.bulletinboard.utilities`, `com.apple.callhistory.pluginhelper`, `com.apple.callintelligenced`, `com.apple.communicationtrustd`, `com.apple.coreaudio.allow-amr-decode`, `com.apple.coreaudio.allow-opus-codec`, `com.apple.coreaudio.private.HasMicrophoneInjectionAccess`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.coreduetd.people`, `com.apple.coremedia.allow-protected-content-playback`, `com.apple.developer.associated-domains`, `com.apple.developer.group-session`, `com.apple.developer.healthkit`, `com.apple.developer.usernotifications.communication`, `com.apple.facetimemessagestored.service`, `com.apple.facetimemessagestored.videomessaging`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.imagent.av`, `com.apple.imdpersistence.IMDPersistenceAgent-GroupMetadata`, `com.apple.itunesstored.private`, `com.apple.media.ringtones.read-only`, `com.apple.mobilemail.mailservices`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.CallHistory.read-write`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.appintents.allowed-bundle-identifiers`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.avatar.store`, `com.apple.private.avfoundation.capture.allow-set-any-user-preferred-camera`, `com.apple.private.avfoundation.capture.use-tundra-personality`, `com.apple.private.bmk.allow`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.canModifyAppLinkPermissions`, `com.apple.private.catalyst-openURL-source`, `com.apple.private.communicationsfilter`, `com.apple.private.copresence.system-activities`, `com.apple.private.coreaudio.initiatetemporarybackgroundplayback.allow`, `com.apple.private.corerecents`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.dmd.emergency-mode`, `com.apple.private.dmd.policy`, `com.apple.private.game-center`, `com.apple.private.game-center.bypass-authentication`, `com.apple.private.icfcallserver`, `com.apple.private.imavcore.imavagent`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.imcore.spi.database-access`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.interstellar.data-access`, `com.apple.private.launchservices.changedefaulthandlers`, `com.apple.private.menubar.allow-av-module-association`, `com.apple.private.menubar.associatedavbundleid`, `com.apple.private.menubar.can-hide-attached-av-module`, `com.apple.private.menubar.disable-user-hiding`, `com.apple.private.menubar.hide-live-activity-settings`, `com.apple.private.messages.collaboration-initiate-send`, `com.apple.private.notificationcenterui.nchostable`, `com.apple.private.persona.read`, `com.apple.private.persona.write`, `com.apple.private.rtcreportingd`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.screencapturekit.sharingsessionsystemui`, `com.apple.private.screentime-communication`, `com.apple.private.security.container-required`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.security.system-application`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.private.shared-with-you.on-screen-content`, `com.apple.private.skylight.unconditional-activation`, `com.apple.private.sociallayer.highlights`, `com.apple.private.sociallayer.shareable-content`, `com.apple.private.suggestions.contacts`, `com.apple.private.suggestions.urls`, `com.apple.private.swc.system-app`, `com.apple.private.tipsd.discoverability`, `com.apple.private.translation`, `com.apple.private.tty.settings`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.runningboard.assertions.frontboard`, `com.apple.runningboard.facetime`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.posterkit.host`, `com.apple.runningboard.trustedtarget`, `com.apple.security.app-sandbox`, `com.apple.security.application-groups`, `com.apple.security.device.camera`, `com.apple.security.device.microphone`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.files.bookmarks.app-scope`, `com.apple.security.files.user-selected.read-only`, `com.apple.security.files.user-selected.read-write`, `com.apple.security.lockdownmode.read`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.springboard.allowallcallurls`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.openurlinbackground`, `com.apple.springboard.openurlswhenlocked`, `com.apple.springboard.topButtonFrames`, `com.apple.system.get-alert-tone`, `com.apple.system.set-alert-tone`, `com.apple.telephonyutilities.callservicesd`, `com.apple.videoconference.allow-conferencing`, `com.apple.visualvoicemail.client`, `com.apple.wifi.manager-access`, `platform-application`, `previous-application-identifiers`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MacInCallService

Seen it use too much CPU, or know what is missing here? [Open an issue about MacInCallService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MacInCallService%3A%20&process=MacInCallService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MacInCallService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/macincallservice.md)
