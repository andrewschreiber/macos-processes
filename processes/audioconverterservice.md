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

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AudioConverterService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioConverterService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioConverterService%3A%20&process=AudioConverterService) |

## What it does

This XPC service has no launchd job of its own, and Apple's Core Audio guide describes the framework's Audio Converter Services interface without mentioning this process. Its fairplay-client entitlement suggests it may also handle protected audio, and its hardened-process entitlement suggests extra protection, which would fit a process that reads untrusted audio data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.AudioConverterService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AudioConverterService.xpc/Contents/MacOS/AudioConverterService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Audio playback or conversion could fail in apps that rely on it, though no source confirms which do. (inferred)

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.coreaudio.LoadConvertersInProcess`, `com.apple.developer.hardened-process`, `com.apple.private.memory.ownership_transfer`, `com.apple.security.script-restrictions`, `fairplay-client`, `lskdd-client`

</details>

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

## Discuss AudioConverterService

Seen it use too much CPU, or know what is missing here? [Open an issue about AudioConverterService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioConverterService%3A%20&process=AudioConverterService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioConverterService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/audioconverterservice.md)
