---
name: "visualintelligenced"
summary: "The daemon behind Visual Intelligence, which lets you ask about, search or act on what is on your Mac screen."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/VisualIntelligenceServices.framework/visualintelligenced"
kind: agent
launchd_labels: ["com.apple.visualintelligenced"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# visualintelligenced

The daemon behind Visual Intelligence, which lets you ask about, search or act on what is on your Mac screen.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Visual Intelligence, Siri questions about on-screen content, Image Search on a screen selection, Screenshot selection (Command-Shift-6) |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about visualintelligenced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22visualintelligenced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=visualintelligenced%3A%20&process=visualintelligenced) |

## What it does

It runs as a launchd agent for the logged-in user, and Apple's man page says users should not launch it by hand. Its entitlements include model inference and Neural Engine access, but no source found describes how it divides the work with other processes.

**History.** The man page says it first appeared in macOS 27, and Apple's developer documentation lists the Visual Intelligence framework from macOS 27.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.visualintelligenced"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/VisualIntelligenceServices.framework/visualintelligenced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.44 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Visual Intelligence features, such as asking about or searching with a screen selection, would probably fail or lose functions. (inferred)
- Suggested actions for selected content, such as Add to Calendar, may not appear; this is inferred from its Mach service for visual action prediction. (inferred)

## Why it gets busy

- Probably when you ask Siri about a selected window or part of the screen, or search with it. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, camera, `kTCCServiceLocation`, media library, microphone, photos, `kTCCServicePhotosAdd`.
- **Entitlements:** 82, among them private user data (3), protected system storage (3), kernel and hardware (2), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.visualintelligence.daemon-status`, `com.apple.visualintelligence.visual-action-prediction`.
- **Network:** No source found lists its own connections. iDownloadBlog reports that Image Search in Visual Intelligence uses Google, but not which process connects.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.Photos`, `com.apple.private.security.storage.PhotosLibraries`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`, `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud:** `com.apple.developer.networking.HotspotConfiguration`, `com.apple.private.network.system-token-fetch`, `com.apple.private.payment.remote-network-payment-initiate`, `com.apple.private.safariviewcontroller.custom-network-attribution-capable`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.RemoteDisplay`, `com.apple.UIKit.vends-view-services`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.aned.private.allow`, `com.apple.aned.private.processModelShare.allow`, `com.apple.application-identifier`, `com.apple.argos.availibility-bypass`, `com.apple.arkit`, `com.apple.assistant.dictation.prerecorded`, `com.apple.assistant.settings`, `com.apple.authkit.client.private`, `com.apple.avfoundation.allow-still-image-capture-shutter-sound-manipulation`, `com.apple.campo-client`, `com.apple.coreaudio.allow-amr-decode`, `com.apple.coreaudio.allow-opus-codec`, `com.apple.developer.applesignin`, `com.apple.duet.activityscheduler.allow`, `com.apple.feedbackd.remote-evaluation`, `com.apple.frontboard.launchapplications`, `com.apple.generativeexperiences.agentMediaStore`, `com.apple.generativeexperiences.generativeexperiencessession`, `com.apple.generativeexperiences.summarization`, `com.apple.generativeexperiences.textcomposition`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.pegasus.context`, `com.apple.photos.bourgeoisie`, `com.apple.private.BarcodeSupport.can-suppress-app-clip-code-url-authorization`, `com.apple.private.ClipServices`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.associated-domains`, `com.apple.private.barcodesupport.allowNotifications`, `com.apple.private.biome.read-write`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.canIgnoreAppLinkEnabledProperty`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.coreservices.canopenactivity`, `com.apple.private.corespeech.audioinjection.xpc`, `com.apple.private.familycircle`, `com.apple.private.parsec.default-client`, `com.apple.private.proactive.visual-action-prediction`, `com.apple.private.stickers`, `com.apple.proactive.eventtracker`, `com.apple.proactive.visual-action-prediction`, `com.apple.rapport.SessionPaired`, `com.apple.security.application-groups`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.siri.activation`, `com.apple.siri.activation.service`, `com.apple.sirittsd.can-dump-audio`, `com.apple.springboard.activateRemoteAlert`, `com.apple.springboard.allowallcallurls`, `com.apple.springboard.hardware-button-service.event-consumption`, `com.apple.springboard.opensensitiveurl`, `com.apple.springboard.openurlinbackground`, `com.apple.springboard.openurlswhenlocked`, `com.apple.springboard.private.capture-button-events`, `com.apple.trial.client`, `com.apple.visualintelligence.private.visual-action-prediction`, `platform-application`

</details>

## launchd jobs

- `com.apple.visualintelligenced` (agent): `/System/Library/LaunchAgents/com.apple.visualintelligenced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss visualintelligenced

Seen it use too much CPU, or know what is missing here? [Open an issue about visualintelligenced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=visualintelligenced%3A%20&process=visualintelligenced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22visualintelligenced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/visualintelligenced.md)
