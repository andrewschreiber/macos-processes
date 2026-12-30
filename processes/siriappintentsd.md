---
name: "siriappintentsd"
summary: "Probably helps Siri carry out app actions offered through App Intents. Apple does not describe it; no public write-up was found."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SiriAppIntentsRuntime.framework/siriappintentsd"
kind: agent
launchd_labels: ["com.apple.siriappintentsd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# siriappintentsd

Probably helps Siri carry out app actions offered through App Intents. Apple does not describe it; no public write-up was found.

macOS 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/siriappintentsd)

## Is siriappintentsd a virus?

The genuine siriappintentsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriappintentsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SiriAppIntentsRuntime.framework/siriappintentsd`.

## What does siriappintentsd do?

This per-user launchd agent offers one Mach service, com.apple.private.siriappintentsd.orchestrator. Its entitlements cover the Siri assistant client and settings, the intelligenceflow orchestrator and toolbox, and storage for Shortcuts, the Siri feature store and generative model assets, which suggests that it sits between Siri requests and app or Shortcuts actions.

**Starts.** On demand.

**Connected with.** Siri, Shortcuts, App Intents (actions that apps offer to the system).

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 22, among them protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.private.siriappintentsd.orchestrator`.

<details><summary>All 22 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.Shortcuts`
- `com.apple.private.security.storage.SiriFeatureStore`
- `com.apple.rootless.storage.shortcuts`

**Other**

- `application-identifier`
- `com.apple.assistant.cdm.client`
- `com.apple.assistant.client`
- `com.apple.assistant.settings`
- `com.apple.intelligenceflow.orchestrator`
- `com.apple.intelligenceflow.orchestrator.features`
- `com.apple.intelligenceflow.toolbox`
- `com.apple.private.assistant.client`
- `com.apple.private.assistant.settings`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-only`
- `com.apple.private.corespotlight.skgupdater`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.logging.admin`
- `com.apple.private.logging.diagnostic`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`

</details>

## launchd jobs

- `com.apple.siriappintentsd` (agent): `/System/Library/LaunchAgents/com.apple.siriappintentsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about siriappintentsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriappintentsd%3A%20&process=siriappintentsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriappintentsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
