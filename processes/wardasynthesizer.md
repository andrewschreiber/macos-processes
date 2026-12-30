---
name: "WardaSynthesizer"
summary: "Probably a built-in text-to-speech engine for some of the macOS system voices."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MacinTalk.framework/PlugIns/WardaSynthesizer.appex/Contents/MacOS/WardaSynthesizer"
kind: app extension
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WardaSynthesizer

Probably a built-in text-to-speech engine for some of the macOS system voices.

| | |
|---|---|
| Kind | app extension |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Read & Speak (Accessibility settings), VoiceOver, System voice |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WardaSynthesizer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WardaSynthesizer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WardaSynthesizer%3A%20&process=WardaSynthesizer) |

## What it does

This sandboxed app extension in Apple's private MacinTalk framework has system voice provider entitlements and links the TextToSpeech and SiriTTSService frameworks. It has no launchd job of its own, and no public source found says which voices or languages it handles.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.MacinTalkFramework.WardaSynthesizer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MacinTalk.framework/PlugIns/WardaSynthesizer.appex/Contents/MacOS/WardaSynthesizer`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably speech from its voices, though which ones is not known. (inferred)

## Why it gets busy

- Probably when an app or accessibility feature requests speech from one of its voices. (inferred)

## What it can reach

- **Entitlements:** 9, among them Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.accessibility.systemvoiceprovider`, `com.apple.security.app-sandbox`, `com.apple.security.cs.disable-library-validation`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.sbpl`

</details>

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

## Discuss WardaSynthesizer

Seen it use too much CPU, or know what is missing here? [Open an issue about WardaSynthesizer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WardaSynthesizer%3A%20&process=WardaSynthesizer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WardaSynthesizer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wardasynthesizer.md)
