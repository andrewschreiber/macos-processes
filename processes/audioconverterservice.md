---
name: "AudioConverterService"
summary: "Probably converts or decodes audio, in a separate process, for apps that use Apple's AudioToolbox framework."
summary_basis: inferred
path: "/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AudioConverterService.xpc/Contents/MacOS/AudioConverterService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AudioConverterService

Probably converts or decodes audio, in a separate process, for apps that use Apple's AudioToolbox framework.

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/audioconverterservice)

## Is AudioConverterService a virus?

The genuine AudioConverterService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.AudioConverterService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AudioConverterService.xpc/Contents/MacOS/AudioConverterService`.

## Can I disable AudioConverterService?

- Audio playback or conversion could fail in apps that rely on it, though no source confirms which do. (inferred)

## What does AudioConverterService do?

This XPC service has no launchd job of its own, and Apple's Core Audio guide describes the framework's Audio Converter Services interface without mentioning this process. Its fairplay-client entitlement suggests it may also handle protected audio, and its hardened-process entitlement suggests extra protection, which would fit a process that reads untrusted audio data.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Other**

- `com.apple.coreaudio.LoadConvertersInProcess`
- `com.apple.developer.hardened-process`
- `com.apple.private.memory.ownership_transfer`
- `com.apple.security.script-restrictions`
- `fairplay-client`
- `lskdd-client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AudioConverterService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioConverterService%3A%20&process=AudioConverterService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioConverterService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
