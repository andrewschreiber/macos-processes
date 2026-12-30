---
name: "AudioConverterHardenedService"
summary: "Probably converts audio between formats for other programs, in a separate, restricted process. Apple does not describe it publicly."
summary_basis: inferred
path: "/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AudioConverterHardenedService.xpc/Contents/MacOS/AudioConverterHardenedService"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AudioConverterHardenedService

Probably converts audio between formats for other programs, in a separate, restricted process. Apple does not describe it publicly.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AudioConverterHardenedService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioConverterHardenedService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioConverterHardenedService%3A%20&process=AudioConverterHardenedService) |

## What it does

This XPC service in Apple's AudioToolbox framework has entitlements for hardened processes and script restrictions, which suggests that it is meant to isolate conversion from the calling program. No public source was found that says which programs use it or when it is chosen.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.AudioConverterService.Hardened"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AudioConverterHardenedService.xpc/Contents/MacOS/AudioConverterHardenedService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Audio conversion would probably fail or be interrupted in programs that rely on it. (inferred)

## Why it gets busy

- Probably a program encoding, decoding or resampling audio through AudioToolbox. (inferred)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.coreaudio.LoadConvertersInProcess`, `com.apple.developer.hardened-process`, `com.apple.private.memory.ownership_transfer`, `com.apple.private.security.message-filter`, `com.apple.security.script-restrictions`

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

## Discuss AudioConverterHardenedService

Seen it use too much CPU, or know what is missing here? [Open an issue about AudioConverterHardenedService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AudioConverterHardenedService%3A%20&process=AudioConverterHardenedService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AudioConverterHardenedService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/audioconverterhardenedservice.md)
