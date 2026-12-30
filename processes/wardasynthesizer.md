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

macOS 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/wardasynthesizer)

## Why it gets busy

- Probably when an app or accessibility feature requests speech from one of its voices. (inferred)

## Is WardaSynthesizer a virus?

The genuine WardaSynthesizer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.MacinTalkFramework.WardaSynthesizer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MacinTalk.framework/PlugIns/WardaSynthesizer.appex/Contents/MacOS/WardaSynthesizer`.

## Can I disable WardaSynthesizer?

- Probably speech from its voices, though which ones is not known. (inferred)

## What does WardaSynthesizer do?

This sandboxed app extension in Apple's private MacinTalk framework has system voice provider entitlements and links the TextToSpeech and SiriTTSService frameworks. It has no launchd job of its own, and no public source found says which voices or languages it handles.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Read & Speak (Accessibility settings), VoiceOver, System voice.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 9, among them Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.accessibility.systemvoiceprovider`
- `com.apple.security.app-sandbox`
- `com.apple.security.cs.disable-library-validation`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`
- `com.apple.security.temporary-exception.sbpl`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about WardaSynthesizer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WardaSynthesizer%3A%20&process=WardaSynthesizer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WardaSynthesizer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
