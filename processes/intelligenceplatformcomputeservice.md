---
name: "IntelligencePlatformComputeService"
summary: "Probably runs background computing jobs for Apple's Intelligence Platform, which builds a private, on-device knowledge graph about the user."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IntelligencePlatformCompute.framework/Versions/A/XPCServices/IntelligencePlatformComputeService.xpc/Contents/MacOS/IntelligencePlatformComputeService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IntelligencePlatformComputeService

Probably runs background computing jobs for Apple's Intelligence Platform, which builds a private, on-device knowledge graph about the user.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about IntelligencePlatformComputeService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IntelligencePlatformComputeService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IntelligencePlatformComputeService%3A%20&process=IntelligencePlatformComputeService) |

## What it does

This XPC service in the private IntelligencePlatformCompute framework has no man page or launchd job, and no Apple page found explains how it divides work with the related daemon intelligenceplatformd, whose man page describes a general purpose knowledge graph that other system components can query. Its entitlements cover contacts, email, significant locations, Spotlight search, photo analysis, Biome event streams and the Neural Engine.

**History.** Users reported it on macOS 14.1 Sonoma, before Apple Intelligence was released for the Mac; the version that introduced it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.intelligenceplatform.IntelligencePlatformComputeService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IntelligencePlatformCompute.framework/Versions/A/XPCServices/IntelligencePlatformComputeService.xpc/Contents/MacOS/IntelligencePlatformComputeService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.48 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Heavy disk writes after an update to macOS 15.0 and 15.0.1. One Mac mini M2 owner reported it happening twice. No cause was found in the text available. ([reported](https://forums.macrumors.com/threads/after-update-to-sequoia-excessive-write-to-ssd-from-one-process.2439559), not rechecked)

## What you can do

- For repeated "quit unexpectedly" alerts, one user on macOS 14.1 said ending the process seemed to help. **Risk:** Interrupts work in progress; does not address the cause, and alerts may return. ([reported](https://web.archive.org/web/20261114065529/https://discussions.apple.com/thread/255240268), not rechecked)

## What it can reach

- **Entitlements:** 51, among them private user data (2), protected system storage (2), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** Its entitlements allow outgoing connections, but the servers and purpose are not documented.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.contacts`, `com.apple.private.tcc.allow.overridable`

**Protected system storage:** `com.apple.private.security.storage.IntelligencePlatform`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.PerfPowerServices.data-donation`, `com.apple.aned.private.ANEAccess.allow`, `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.people`, `com.apple.intelligenceplatform.AssetRegistry`, `com.apple.intelligenceplatform.Coordination`, `com.apple.intelligenceplatform.EventLog`, `com.apple.intelligenceplatform.InferenceSupport`, `com.apple.intelligenceplatform.Internal`, `com.apple.linkd.transcript.privileged`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.place_inference`, `com.apple.pegasus.context`, `com.apple.private.DistributedEvaluation.RecordAccess-com.apple.intelligenceplatform.IntelligencePlatformCore.ERMLRuntimePlugin`, `com.apple.private.assetsd.xpcstore_restricted.access`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.sync`, `com.apple.private.corespotlight.internal`, `com.apple.private.corespotlight.search.internal`, `com.apple.private.email`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.photoanalysisd.access`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.proactive.PersonalizationPortrait.Location.readOnly`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.proactive.PersonalizationPortrait.Topic.readOnly`, `com.apple.proactive.eventtracker`, `com.apple.proactive.sports.xpc`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.asset-access`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.opengl-or-metal`, `com.apple.security.ts.tmpdir`, `com.apple.siriknowledged.koa.donate.internal`, `com.apple.trial.client`, `platform-application`

</details>

## Files

- `~/Library/IntelligencePlatform`: Intelligence Platform databases, also used by other Apple daemons; a forum commenter saw this process with databases open there. ([source](https://forums.macrumors.com/threads/after-update-to-sequoia-excessive-write-to-ssd-from-one-process.2439559))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [IntelligencePlatformComputeService App quit unexpectedly error](https://web.archive.org/web/20261114065529/https://discussions.apple.com/thread/255240268) (Apple Community, archived copy): Repeated crash alerts after an upgrade to Sonoma 14.1.
2. [After update to Sequoia excessive write to SSD from one process](https://forums.macrumors.com/threads/after-update-to-sequoia-excessive-write-to-ssd-from-one-process.2439559) (MacRumors Forums): User report of heavy disk writes, with a reply listing the databases the process had open.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss IntelligencePlatformComputeService

Seen it use too much CPU, or know what is missing here? [Open an issue about IntelligencePlatformComputeService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IntelligencePlatformComputeService%3A%20&process=IntelligencePlatformComputeService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IntelligencePlatformComputeService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/intelligenceplatformcomputeservice.md)
