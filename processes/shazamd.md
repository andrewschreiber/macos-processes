---
name: "shazamd"
summary: "Manages Shazam services and matches songs for apps that use Apple's ShazamKit framework."
summary_basis: documented
path: "/System/Library/Frameworks/ShazamKit.framework/shazamd"
kind: agent
launchd_labels: ["com.apple.shazamd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# shazamd

Manages Shazam services and matches songs for apps that use Apple's ShazamKit framework.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Music Recognition (Recognize Music) in Control Center, Music Recognition in the menu bar, Apps that identify songs with ShazamKit, iCloud sync of identified songs |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about shazamd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22shazamd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=shazamd%3A%20&process=shazamd) |

## What it does

It is a launchd agent inside ShazamKit.framework that runs as the logged-in user; its man page says users cannot run it directly. Its entitlements cover system audio taps, iCloud, push notifications and location, probably for song recognition, history sync and song notifications.

**History.** The man page is dated November 9, 2020. MacRumors reports that macOS Sonoma 14.2 added Music Recognition controls to the menu bar and Control Center.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.shazamd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ShazamKit.framework/shazamd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Song matching in ShazamKit apps; a developer reports error 202 when the app cannot connect to com.apple.shazamd. ([reported](https://developer.apple.com/forums/thread/837008), not rechecked)
- Probably Music Recognition in Control Center and the menu bar, including its song list. (inferred)

## Why it gets busy

- Probably while identifying a song from the microphone or audio playing on the Mac. (inferred)
- Probably while identified songs sync through iCloud. (inferred)

## What you can do

- If you do not use Music Recognition, remove its control from both the menu bar and Control Center, then restart the Mac or end shazamd in Activity Monitor. A MacRumors forum user suggests this. **Risk:** You lose quick access to song identification. Apple does not document this as a way to turn the process off, and it may start again. ([reported](https://forums.macrumors.com/threads/anyone-know-if-music-recognition-can-be-permanently-disabled-in-sequoia.2441753), not rechecked)
- If identified songs do not sync, open System Settings, click your name, then iCloud. Click See All next to Saved to iCloud and confirm that Music Recognition is on. **Risk:** Identified songs sync to other devices on the same Apple Account. ([documented](https://support.apple.com/en-mide/guide/shazam/deva59a13320/web))
- For developers: if a sandboxed app gets ShazamKit error 202, check the log for a sandbox denial of com.apple.shazamd. One developer saw it only in a child process that inherits its parent's sandbox. **Risk:** Reading the log changes nothing. The developer's workaround was a temporary-exception entitlement; we could not confirm that Apple endorses it. ([reported](https://developer.apple.com/forums/thread/837008), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, microphone.
- **Entitlements:** 35, among them private user data (3), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.shazamd`, `com.apple.shazamd`, `com.apple.shazamd.ui`, `com.apple.usernotifications.delegate.com.apple.ShazamNotifications`.
- **Network:** Probably Apple's Shazam service, iCloud (CloudKit) to sync identified songs, and Apple's push notification service, inferred from its entitlements, frameworks and Mach services. No source we found lists its hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.check-by-audit-token`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`

**Other:** `adi-client`, `com.apple.application-identifier`, `com.apple.coreaudio.app-tap`, `com.apple.coreaudio.private.SystemWideTap`, `com.apple.duet.activityscheduler.allow`, `com.apple.itunesstored.private`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.private.ShazamKit`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.applemediaservices`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.mediasafetynet.exception.shazam`, `com.apple.private.shazamkit.persistence`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.shortcuts.background-running`, `com.apple.systemstatus.activityattribution`, `fairplay-client`

</details>

## launchd jobs

- `com.apple.shazamd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.shazamd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ShazamKit under the App Sandbox on macOS — sanctioned way to reach com.apple.shazamd? (error 202)](https://developer.apple.com/forums/thread/837008) (Apple Developer Forums): Shows the App Sandbox blocking an app from this daemon, with the log denial and a workaround.
2. [Anyone know if Music Recognition can be permanently disabled in Sequoia?](https://forums.macrumors.com/threads/anyone-know-if-music-recognition-can-be-permanently-disabled-in-sequoia.2441753) (MacRumors Forums): A user suggests how to stop the process from running on Sequoia.
3. [How to Shazam Music From Your Mac's Menu Bar](https://www.macrumors.com/how-to/shazam-music-on-your-mac/) (MacRumors, 2023-12-19): Explains the Mac feature, its song history and how deletions sync, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss shazamd

Seen it use too much CPU, or know what is missing here? [Open an issue about shazamd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=shazamd%3A%20&process=shazamd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22shazamd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/shazamd.md)
