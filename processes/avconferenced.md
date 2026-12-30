---
name: "avconferenced"
summary: "Handles camera, audio and video streams for FaceTime calls, and probably other AVConference features such as Sidecar and iPhone Mirroring."
summary_basis: reported
path: "/usr/libexec/avconferenced"
kind: agent
launchd_labels: ["com.apple.videoconference.camera"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# avconferenced

Handles camera, audio and video streams for FaceTime calls, and probably other AVConference features such as Sidecar and iPhone Mirroring.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | FaceTime, Sidecar, iPhone Mirroring, Continuity Camera, AirPlay screen mirroring |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about avconferenced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avconferenced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avconferenced%3A%20&process=avconferenced) |

## What it does

This per-user launchd agent offers Mach services for video conferencing, its camera and its audio devices, and links Apple's private AVConference framework. Its entitlements cover camera access, screen capture without a prompt, push connections and speech translation, so those abilities alone are not a sign of tampering.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.avconferenced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/avconferenced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FaceTime calls. One user declined a prompt to run avconferenced, and then incoming and outgoing calls failed. (reported)
- Probably also Sidecar, iPhone Mirroring and Continuity Camera, which Apple ties to the AVConference framework. ([inferred](https://jobs.anitab.org/companies/apple/jobs/62519823-real-time-streaming-media-software-engineer-avconference))

## Why it gets busy

- FaceTime use. One user saw memory grow by about 5 to 10 MB every few minutes. ([reported](https://forums.macrumors.com/threads/massive-facetime-memory-leak.2034948/), not rechecked)
- Sidecar on an M1 Mac. One user saw 33 GB of memory and heavy swap use. ([reported](https://forums.macrumors.com/threads/m1-and-sidecar-memory-leakage.2289412/), not rechecked)

## What you can do

- If its memory keeps growing during Sidecar use, disconnect Sidecar. One M1 Mac user said this made the Mac responsive again. **Risk:** The iPad stops being a display, and its windows move to the Mac. ([reported](https://forums.macrumors.com/threads/m1-and-sidecar-memory-leakage.2289412/), not rechecked)
- If FaceTime calls fail after you refused a prompt about avconferenced, check that the file is /usr/libexec/avconferenced and signed by Apple, then allow it in that tool. **Risk:** The process can then make or accept the blocked connections. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera, media library, microphone, screen recording.
- **Entitlements:** 86, among them private user data (1), credentials and keys (1), kernel and hardware (4), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.videoconference.audiodevice`, `com.apple.videoconference.audiotranscriptionanalysis`, `com.apple.videoconference.avconference`, `com.apple.videoconference.camera`.
- **Network:** Apple lists TCP 80, 443 and 5223, and UDP 3478 to 3497, 16384 to 16387, and 16393 to 16402 for FaceTime, but not which process opens each. This one probably carries the call media.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.private.iokit.darkwake-control`, `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.aps-client-cert-access`, `com.apple.private.aps-connection-initiate`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `DiagnosticMessagesHistory`, `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.application-identifier`, `com.apple.assistant.dictation`, `com.apple.assistant.dictation.prerecorded`, `com.apple.authkit.client.internal`, `com.apple.avfoundation.allow-video-data-output-to-change-output-dimensions`, `com.apple.coreaudio.app-tap`, `com.apple.coremedia.virtualdisplaycg.allow`, `com.apple.coretelephony.Calls.allow`, `com.apple.developer.game-center`, `com.apple.developer.hardened-process`, `com.apple.feedbackd.remote-evaluation`, `com.apple.imagent`, `com.apple.imagent.av`, `com.apple.mediaanalysisd.client`, `com.apple.private.SkyLight.DisplayStreamFoveation`, `com.apple.private.SkyLight.screenwatcherexempt`, `com.apple.private.accounts.allaccounts`, `com.apple.private.audio.driver.extrinsic.registration`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.audio.suppress-mic-indicator`, `com.apple.private.audio.unitap`, `com.apple.private.audiotranscriptionanalysis.serverhost`, `com.apple.private.audiotranscriptionanalysisclient`, `com.apple.private.biome.read-write`, `com.apple.private.coreaudio.remoteNotificationcenter.allow`, `com.apple.private.coreaudio.rpbserver`, `com.apple.private.corewifi`, `com.apple.private.corewifi.internal`, `com.apple.private.disable.screencapturekit.alert`, `com.apple.private.feedback.drafting`, `com.apple.private.ggdsw.GPUProcessProtectedContent`, `com.apple.private.icfcallserver`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.launchservices.changedefaulthandlers`, `com.apple.private.mediaexperience.smartRoutingScore.allow`, `com.apple.private.notificationcenterui.alerts`, `com.apple.private.rtcreportingd`, `com.apple.private.screencapturekit`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.publish-screen-attribution`, `com.apple.private.screencapturekit.sharingsession`, `com.apple.private.screencapturekit.sharingsessionsystemui`, `com.apple.private.sensitivecontentanalysis.client`, `com.apple.private.speechtranslationclient`, `com.apple.private.spindump.generatespindump`, `com.apple.private.translation`, `com.apple.private.videoprocessing.remote`, `com.apple.relatived.tempest`, `com.apple.replaykit.sharingsession`, `com.apple.security.device.camera`, `com.apple.security.device.microphone`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.files.user-selected.read-write`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.selectivesharing.session_system`, `com.apple.symptom_diagnostics.report`, `com.apple.systemstatus.activityattribution`, `com.apple.systemstatus.domains`, `com.apple.tailspin.dump-output`, `com.apple.telephonyutilities.callservicesd`, `com.apple.trial.client`, `com.apple.wifi.manager-access`, `com.apple.wifi.priority.internal`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## Management profile keys

- `allowiPhoneMirroring`: Allow iPhone mirroring: Restricting this on a supervised Mac with macOS 15 or later stops it from mirroring an iPhone. ([source](https://support.apple.com/guide/deployment/review-device-management-restrictions-dep739685973/web))

## launchd jobs

- `com.apple.videoconference.camera` (agent): `/System/Library/LaunchAgents/com.apple.avconferenced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [M1 And Sidecar Memory Leakage](https://forums.macrumors.com/threads/m1-and-sidecar-memory-leakage.2289412/) (MacRumors Forums): Memory and swap figures from an M1 Mac using Sidecar, and what happened after disconnecting.
2. [Real-Time Streaming Media Software Engineer (AVConference) @ Apple](https://jobs.anitab.org/companies/apple/jobs/62519823-real-time-streaming-media-software-engineer-avconference) (AnitaB.org job board, 2025-11-20): Apple's own list of features built by the team behind the framework this process links.
3. [Massive FaceTime memory leak?](https://forums.macrumors.com/threads/massive-facetime-memory-leak.2034948/) (MacRumors Forums): Several users compare memory growth, and one says the discrete GPU stays on after FaceTime closes.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss avconferenced

Seen it use too much CPU, or know what is missing here? [Open an issue about avconferenced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=avconferenced%3A%20&process=avconferenced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22avconferenced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/avconferenced.md)
