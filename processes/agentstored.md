---
name: "agentstored"
summary: "Probably stores and manages your Siri conversations. Apple's man page says only that it powers \"agent session\" on this device."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AgentSessionKitRuntime.framework/Versions/A/agentstored"
kind: agent
launchd_labels: ["com.apple.GenerativeFunctions.agentstored"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# agentstored

Probably stores and manages your Siri conversations. Apple's man page says only that it powers "agent session" on this device.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri app, Siri, Apple Intelligence |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about agentstored](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22agentstored%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=agentstored%3A%20&process=agentstored) |

## What it does

This launchd agent runs as the logged-in user and offers services named agentSessionStore and agentMediaStore, plus one for Siri transcript turns. A forensic researcher found Siri app conversations in AgentSessionStore.sqlite, inside a folder named AgentSessionKit, but does not name the process that writes it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.GenerativeFunctions.agentstored"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AgentSessionKitRuntime.framework/Versions/A/agentstored`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably saving and reopening Siri conversations. (inferred)

## Why it gets busy

- One user on macOS 27 reported nonstop 100% use of one core, even after a reboot, with about 39 GB written to disk. No cause is known. ([reported](https://macos-tahoe.com/blog/macos-27-battery-drain-overnight-sleep-idle-wake-reasons-fix-2026/))
- Probably when you talk to Siri, since most interactions are also saved to the Siri app's history. ([inferred](http://www.swiftforensics.com/2026/11/siri-app-conversations.html))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`, photos.
- **Entitlements:** 44, among them private user data (4), protected system storage (3), credentials and keys (1), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.GenerativeFunctions.agentstored.agentDebug`, `com.apple.aps.agentstored`, `com.apple.cascade.donationrequest.Siri.Transcript.Turn`, `com.apple.generativeexperiences.agentMediaStore`, `com.apple.generativeexperiences.agentSessionStore`.
- **Network:** Probably iCloud and Apple's push service, given its CloudKit and push notification entitlements and push Mach service. Apple says Siri conversation history syncs between devices on the same Apple Account, but does not name this process.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.allowassetexpunge`, `com.apple.private.photos.allowlibraryupgrade`, `com.apple.private.photos.service.librarymanagement`, `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppleIntelligencePlatform`, `com.apple.private.security.storage.PhotosLibraries`, `com.apple.rootless.storage.shortcuts`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.appleintelligencereporting.processing`, `com.apple.application-identifier`, `com.apple.assertiond.system-shell`, `com.apple.authkit.client.internal`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.linkd.registry`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.photos.bourgeoisie`, `com.apple.private.accounts.allaccounts`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.generativesearch.client.search`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.security.daemon-container`, `com.apple.private.xpc.launchd.app-server`, `com.apple.proactive.eventtracker`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.ts.daemon-container`, `com.apple.siri.VoiceShortcuts.xpc`, `com.apple.trial.client`

</details>

## Files

- `~/Library/Daemon Containers/<UUID>/Data/AgentSessionKit/AgentSessionStore.sqlite`: Siri app conversation history. The UUID differs on each Mac. That agentstored owns this file is inferred from the names. Treat it as private data. ([source](http://www.swiftforensics.com/2026/11/siri-app-conversations.html))

## launchd jobs

- `com.apple.GenerativeFunctions.agentstored` (agent): `/System/Library/LaunchAgents/com.apple.GenerativeFunctions.agentstored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Siri app conversations](http://www.swiftforensics.com/2026/11/siri-app-conversations.html) (swiftforensics.com, 2026-11-15): Explains the conversation database's tables, attachment references, and how removed entries are marked.
2. [macOS 27 Battery Drain Overnight? Find What Wakes Your Mac](https://macos-tahoe.com/blog/macos-27-battery-drain-overnight-sleep-idle-wake-reasons-fix-2026/) (macos-tahoe.com, 2026): Summarizes a MacRumors report of constant CPU use and two attempted fixes that did not help.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss agentstored

Seen it use too much CPU, or know what is missing here? [Open an issue about agentstored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=agentstored%3A%20&process=agentstored) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22agentstored%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/agentstored.md)
