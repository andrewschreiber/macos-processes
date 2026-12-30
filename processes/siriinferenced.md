---
name: "siriinferenced"
summary: "Probably a per-user Siri helper that uses contacts, calls, places and app activity to resolve requests and support Siri suggestions."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SiriInference.framework/Versions/A/siriinferenced"
kind: agent
launchd_labels: ["com.apple.siriinferenced"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# siriinferenced

Probably a per-user Siri helper that uses contacts, calls, places and app activity to resolve requests and support Siri suggestions.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri, Siri Suggestions |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14 at `/System/Library/PrivateFrameworks/SiriInference.framework/Support/siriinferenced` |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about siriinferenced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriinferenced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriinferenced%3A%20&process=siriinferenced) |

## What it does

It is a launchd agent inside Apple's private SiriInference framework and runs as the logged-in user. Its launchd job offers services named for signals, for remembered items and for Siri suggestions. Its entitlements cover Contacts, call history, HomeKit, significant locations and app activity streams, plus protected storage named SiriInference and SiriReferenceResolution. Apple has no man page for it, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriinferenced"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SiriInference.framework/Versions/A/siriinferenced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.55 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Siri suggestions would probably stop or get worse, because this agent provides the com.apple.sirisuggestions service. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceSiriAccess`, `kTCCServiceWillow`.
- **Entitlements:** 82, among them private user data (2), protected system storage (7), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.siriinferenced`, `com.apple.siriinferenced.remembers`, `com.apple.siriinferenced.signals`, `com.apple.sirisuggestions`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.CallHistory`, `com.apple.private.security.storage.HomeKit`, `com.apple.private.security.storage.SiriInference`, `com.apple.private.security.storage.SiriReferenceResolution`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.rootless.storage.proactivepredictions`, `com.apple.rootless.storage.shortcuts`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.icloud.fmfd.access`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CallHistory.sync.allow`, `com.apple.Contacts.database-allow`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.Maps.tripsharing.sharing`, `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.application-identifier`, `com.apple.appprotectiond.read.access`, `com.apple.assistant.settings`, `com.apple.authkit.client.internal`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.homekit`, `com.apple.extensionkit.host.extension-point-identifiers`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.homekit.private-spi-access`, `com.apple.intelligenceflow.context`, `com.apple.intelligenceplatform.EntityResolution`, `com.apple.intelligenceplatform.View`, `com.apple.internal.intelligenceplatform.use-cases`, `com.apple.itunesstored.private`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.effective_bundle`, `com.apple.private.CallHistory.read`, `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.siriinference-dodml-plugin`, `com.apple.private.SiriSuggestionsBookkeepingService.xpc`, `com.apple.private.appintents.connection`, `com.apple.private.applemediaservices`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.biome.sync`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.familycircle`, `com.apple.private.homekit`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.suggestions.contacts`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readWrite`, `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`, `com.apple.proactive.PersonalizationPortrait.Topic.readWrite`, `com.apple.proactive.eventtracker`, `com.apple.runningboard.assertions.siri`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.ts.geoservices`, `com.apple.security.ts.read-any-bundle`, `com.apple.security.ts.tmpdir`, `com.apple.shortcuts.stepwise-execution`, `com.apple.shortcuts.variable-injection`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.siriknowledged`, `com.apple.telephonyutilities.callservicesd`, `com.apple.trial.client`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.siriinferenced` (agent): `/System/Library/LaunchAgents/com.apple.siriinferenced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss siriinferenced

Seen it use too much CPU, or know what is missing here? [Open an issue about siriinferenced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriinferenced%3A%20&process=siriinferenced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriinferenced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/siriinferenced.md)
