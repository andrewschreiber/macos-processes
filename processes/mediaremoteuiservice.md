---
name: "MediaRemoteUIService"
summary: "Probably draws the Mac's system Now Playing and media control screens, using Apple's private MediaRemote framework."
summary_basis: inferred
path: "/System/Library/CoreServices/MediaRemoteUIService.app/Contents/MacOS/MediaRemoteUIService"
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

# MediaRemoteUIService

Probably draws the Mac's system Now Playing and media control screens, using Apple's private MediaRemote framework.

| | |
|---|---|
| Kind | app |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Now Playing |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about MediaRemoteUIService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MediaRemoteUIService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MediaRemoteUIService%3A%20&process=MediaRemoteUIService) |

## What it does

We found no Apple description, but it links NowPlayingUI, MediaRemote, MediaControl and SwiftUI, which points to an interface process rather than a playback engine. Its entitlements let it send media commands, control system volume, set the audio output device and post banners, and one user's samples during music playback showed SwiftUI and NowPlayingUI drawing work and audio waveform threads.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MediaRemoteUIService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/MediaRemoteUIService.app/Contents/MacOS/MediaRemoteUIService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the system Now Playing interface. No source confirms which screens. (inferred)

## Why it gets busy

- Music playback. One user on macOS 27.3.1 saw repeated redraws while an Electron music app played, raising WindowServer load and dropping frames. ([reported](https://github.com/any-listen/any-listen/issues/615))
- Track changes. The same user measured a CPU time jump after a single one. ([reported](https://github.com/any-listen/any-listen/issues/615))

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library, `kTCCServiceWillow`.
- **Entitlements:** 62, among them private user data (1), protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.coreduet_knowledge_store`

**Other:** `CARAppHidden`, `CARCapableApp`, `application-identifier`, `com.apple.DeviceAccess`, `com.apple.MobileAsset.SharingDeviceAssets`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.QuartzCore.secure-mode`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.avfoundation.allow-identifying-output-device-details`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.bannerkit.post`, `com.apple.coreaudio.app-tap`, `com.apple.coreaudio.private.SystemWideTap`, `com.apple.coreduetd.allow`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.developer.media-device-discovery-extension`, `com.apple.developer.usernotifications.time-sensitive`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.intelligentrouting.recommendationservice`, `com.apple.intents.extension.discovery`, `com.apple.itunesstored.private`, `com.apple.mediacontrol.client`, `com.apple.mediaremote.allow`, `com.apple.mediaremote.device-info`, `com.apple.mediaremote.group-sessions`, `com.apple.mediaremote.remote-control-discovery`, `com.apple.mediaremote.send-commands`, `com.apple.mediaremote.system-volume-control`, `com.apple.mediaremote.ui-control`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.carkit`, `com.apple.private.coreaudio.borrowaudiosession.allow`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.menubar.allow-scene-override-associated-apps`, `com.apple.private.security.container-required`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.runningboard.launchprocess`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.sharing.Session`, `com.apple.springboard-ui.client`, `com.apple.springboard.activateRemoteAlert`, `com.apple.springboard.hardware-button-service.background-event-consumption`, `com.apple.springboard.hardware-button-service.event-consumption`, `com.apple.springboard.homeScreenIconStyle`, `com.apple.springboard.lockScreenContentAssertion`, `com.apple.springboard.remote-alert`, `com.apple.springboard.stark.activateBackgroundProvider`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\] macOS 播放音乐时触发 MediaRemoteUIService 与 WindowServer 占用飙升导致全局掉帧](https://github.com/any-listen/any-listen/issues/615) (GitHub, 2026-12-28): In Chinese. Compares CPU and GPU load during and after the spike, with sample traces. No confirmed fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss MediaRemoteUIService

Seen it use too much CPU, or know what is missing here? [Open an issue about MediaRemoteUIService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MediaRemoteUIService%3A%20&process=MediaRemoteUIService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MediaRemoteUIService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediaremoteuiservice.md)
