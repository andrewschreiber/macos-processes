---
name: "CoreSpeechXPC"
summary: "Probably a helper in Apple's private CoreSpeech framework that handles speech models for Siri and its voice trigger; undocumented by Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreSpeech.framework/Versions/A/XPCServices/CoreSpeechXPC.xpc/Contents/MacOS/CoreSpeechXPC"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CoreSpeechXPC

Probably a helper in Apple's private CoreSpeech framework that handles speech models for Siri and its voice trigger; undocumented by Apple.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about CoreSpeechXPC](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreSpeechXPC%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreSpeechXPC%3A%20&process=CoreSpeechXPC) |

## What it does

This XPC service has no launchd job of its own; it links VoiceTrigger, EmbeddedAcousticRecognition and AssistantServices, and its asset and Trial entitlements suggest it reads downloadable speech assets and Apple's trial configuration. It is separate from corespeechd, and no source found describes how the two divide the work.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corespeech.xpc"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreSpeech.framework/Versions/A/XPCServices/CoreSpeechXPC.xpc/Contents/MacOS/CoreSpeechXPC`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.trial.client`

</details>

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

## Discuss CoreSpeechXPC

Seen it use too much CPU, or know what is missing here? [Open an issue about CoreSpeechXPC](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreSpeechXPC%3A%20&process=CoreSpeechXPC) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreSpeechXPC%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corespeechxpc.md)
