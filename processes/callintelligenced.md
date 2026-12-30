---
name: "callintelligenced"
summary: "Apple's call intelligence server, which runs call intelligence features that its man page does not name."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CallIntelligence.framework/callintelligenced"
kind: agent
launchd_labels: ["com.apple.callintelligenced"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# callintelligenced

Apple's call intelligence server, which runs call intelligence features that its man page does not name.

| | |
|---|---|
| Kind | agent |
| Runs as | mobile |
| Starts | On demand |
| Connected with | Phone, FaceTime, Apple Intelligence |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about callintelligenced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callintelligenced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callintelligenced%3A%20&process=callintelligenced) |

## What it does

This launchd agent offers two Mach services, one named for a call assistant, and has entitlements for call history, telephony audio, microphone input, and Apple's on-device model services. This suggests that it links phone or FaceTime calls with Apple Intelligence; the man page says it has no configuration options and users should not run it manually.

**History.** The man page is dated November 22, 2024. A comparison of two iOS 27.2 builds lists the process at the same path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.callintelligenced"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CallIntelligence.framework/callintelligenced`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Call intelligence features, which Apple does not list by name. (inferred)

## Why it gets busy

- Probably during or around calls, when a feature needs audio or a language model, judging by its entitlements; no report confirms it. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceSpeechRecognition`.
- **Entitlements:** 72, among them private user data (3), protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.callintelligenced.callassistant`, `com.apple.callintelligenced.service`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.calendars`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`, `com.apple.private.security.storage.MobileAssetGenerativeModels`

**Other:** `application-identifier`, `com.apple.CallHistory.sync.allow`, `com.apple.CommCenter.fine-grained`, `com.apple.PerfPowerServices.data-donation`, `com.apple.TextUnderstanding.process`, `com.apple.appprotectiond.read.access`, `com.apple.assistant.client`, `com.apple.assistant.dictation.prerecorded`, `com.apple.audio.allows.mix.to.uplink`, `com.apple.coreaudio.CanTapTelephony`, `com.apple.coreaudio.app-tap`, `com.apple.coreaudio.private.SystemWideTap`, `com.apple.coretelephony.Calls.allow`, `com.apple.coretelephony.Identity.get`, `com.apple.duet.activityscheduler.allow`, `com.apple.facetimemessagestored.service`, `com.apple.frontboard.launchapplications`, `com.apple.generativeexperiences.agentSessionStore`, `com.apple.generativeexperiences.availabilityService`, `com.apple.gms.availability`, `com.apple.idle-timer-services`, `com.apple.intelligenceflow.context`, `com.apple.intelligenceflow.orchestrator`, `com.apple.intelligenceflow.orchestrator.features`, `com.apple.intelligenceflow.querydecoration`, `com.apple.intelligenceflow.toolbox`, `com.apple.intelligenceflow.uiContext`, `com.apple.linkd.transcript.privileged`, `com.apple.modelcatalog.full-access`, `com.apple.modelmanager.inference`, `com.apple.pegasus.context`, `com.apple.private.CallHistory.read-write`, `com.apple.private.appintents.extension-host`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.audio.interprocess-tap`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.intelligenceflow.group-identifier`, `com.apple.private.intelligenceflow.orchestrator`, `com.apple.private.intelligenceflow.orchestrator.transcript-manipulation`, `com.apple.private.notificationcenterui.alerts`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.runningboard.assertions.callservicesd`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.device.audio-input`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-lookup.xpc-service-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.ts.tmpdir`, `com.apple.siri.activation.service`, `com.apple.sirittsd.can-dump-audio`, `com.apple.speech.localspeechrecognition`, `com.apple.telephonyutilities.callservicesd`, `com.apple.trial.client`, `com.apple.usernotifications.listener`, `com.apple.videoconference.allow-conferencing`

</details>

## launchd jobs

- `com.apple.callintelligenced` (agent): `/System/Library/LaunchAgents/com.apple.callintelligenced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss callintelligenced

Seen it use too much CPU, or know what is missing here? [Open an issue about callintelligenced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=callintelligenced%3A%20&process=callintelligenced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22callintelligenced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/callintelligenced.md)
