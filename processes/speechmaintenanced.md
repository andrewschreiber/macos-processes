---
name: "speechmaintenanced"
summary: "Probably does background upkeep for Apple's on-device speech recognition, used by Siri and Dictation; Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreEmbeddedSpeechRecognition.framework/speechmaintenanced"
kind: agent
launchd_labels: ["com.apple.speechmaintenanced"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# speechmaintenanced

Probably does background upkeep for Apple's on-device speech recognition, used by Siri and Dictation; Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri, Dictation |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about speechmaintenanced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22speechmaintenanced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=speechmaintenanced%3A%20&process=speechmaintenanced) |

## What it does

This per-user launchd agent ships inside Apple's private CoreEmbeddedSpeechRecognition framework and links the Speech and SpeechEngine frameworks. Its entitlements cover assistant settings, downloadable system assets, the model catalog and scheduled background activity.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speechmaintenanced"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreEmbeddedSpeechRecognition.framework/speechmaintenanced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Dictation may stop working: one script author lists this process with corespeechd and DictationIM as parts of Dictation lost when all are disabled. The effect of stopping it alone is not described. ([reported](https://github.com/cognivore/deshitify-mac-scripts))

## What it can reach

- **Entitlements:** 24, among them protected system storage (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.speechmaintenanced`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.triald`

**Other:** `com.apple.application-identifier`, `com.apple.assistant.settings`, `com.apple.duet.activityscheduler.allow`, `com.apple.intelligenceplatform.View`, `com.apple.linkd.registry`, `com.apple.modelcatalog.full-access`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.assistant.settings`, `com.apple.private.biome.read-write`, `com.apple.private.familycircle`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.intelligenceplatform.views.read-only`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.ts.tmpdir`, `com.apple.trial.client`, `platform-application`

</details>

## launchd jobs

- `com.apple.speechmaintenanced` (agent): `/System/Library/LaunchAgents/com.apple.speechmaintenanced.plist`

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

## Discuss speechmaintenanced

Seen it use too much CPU, or know what is missing here? [Open an issue about speechmaintenanced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=speechmaintenanced%3A%20&process=speechmaintenanced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22speechmaintenanced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/speechmaintenanced.md)
