---
name: "MediaRemoteUI"
summary: "Probably draws system media control panels, such as Now Playing and audio output selection, for the logged-in user."
summary_basis: inferred
path: "/System/Library/CoreServices/MediaRemoteUI.app/Contents/MacOS/MediaRemoteUI"
kind: angel
launchd_labels: ["com.apple.MediaRemoteUI"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MediaRemoteUI

Probably draws system media control panels, such as Now Playing and audio output selection, for the logged-in user.

| | |
|---|---|
| Kind | angel |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about MediaRemoteUI](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MediaRemoteUI%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MediaRemoteUI%3A%20&process=MediaRemoteUI) |

## What it does

With no Apple description found, its role is inferred from its signature: it links MediaRemote, MediaServices and SwiftUI, and runs as a launchd angel with the Mach service com.apple.mediaremoteui.services. Its entitlements cover sending media commands, controlling system volume, setting the output device, tapping app audio, posting banners, group sessions, HomeKit and SessionKit requests, but which of the last three it uses on a Mac is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MediaRemoteUI"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/MediaRemoteUI.app/Contents/MacOS/MediaRemoteUI`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: media library.
- **Entitlements:** 59, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mediaremoteui.services`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.coreduet_knowledge_store`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.MobileAsset.SharingDeviceAssets`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.PerfPowerServices.data-donation`, `com.apple.QuartzCore.secure-mode`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.avfoundation.allow-identifying-output-device-details`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.backlight.allowsActivationObservation`, `com.apple.backlight.allowsPerformingEventObservation`, `com.apple.bannerkit.post`, `com.apple.coreaudio.app-tap`, `com.apple.coreaudio.private.SystemWideTap`, `com.apple.coreduetd.allow`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.intents.extension.discovery`, `com.apple.itunesstored.private`, `com.apple.mediaremote.allow`, `com.apple.mediaremote.device-info`, `com.apple.mediaremote.group-sessions`, `com.apple.mediaremote.remote-control-discovery`, `com.apple.mediaremote.send-commands`, `com.apple.mediaremote.system-volume-control`, `com.apple.mediaremote.ui-control`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.biome.read-only`, `com.apple.private.coreaudio.borrowaudiosession.allow`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.container-required`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.runningboard.assertions.angeltarget`, `com.apple.runningboard.launchprocess`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.springboard-ui.client`, `com.apple.springboard.activateRemoteAlert`, `com.apple.springboard.hardware-button-service.background-event-consumption`, `com.apple.springboard.hardware-button-service.event-consumption`, `com.apple.springboard.lockScreenContentAssertion`, `com.apple.springboard.remote-alert`, `com.apple.springboard.stark.activateBackgroundProvider`, `com.apple.wifi.manager-access`

</details>

## launchd jobs

- `com.apple.MediaRemoteUI` (angel): `/System/Library/LaunchAngels/com.apple.MediaRemoteUI.plist`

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

## Discuss MediaRemoteUI

Seen it use too much CPU, or know what is missing here? [Open an issue about MediaRemoteUI](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MediaRemoteUI%3A%20&process=MediaRemoteUI) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MediaRemoteUI%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediaremoteui.md)
