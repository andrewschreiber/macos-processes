---
name: "SpeechSynthesisServerXPC"
summary: "Probably a sandboxed helper of Apple's SpeechSynthesis framework, doing part of the text-to-speech work for apps using older Mac speech interfaces."
summary_basis: inferred
path: "/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/SpeechSynthesis.framework/Versions/A/XPCServices/SpeechSynthesisServerXPC.xpc/Contents/MacOS/SpeechSynthesisServerXPC"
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

# SpeechSynthesisServerXPC

Probably a sandboxed helper of Apple's SpeechSynthesis framework, doing part of the text-to-speech work for apps using older Mac speech interfaces.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about SpeechSynthesisServerXPC](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpeechSynthesisServerXPC%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpeechSynthesisServerXPC%3A%20&process=SpeechSynthesisServerXPC) |

## What it does

This XPC service inside SpeechSynthesis.framework, part of ApplicationServices, has a sandbox exception for looking up certain named system services; such services normally start on demand, and no launchd job was found. No Apple page or independent report describing its exact job was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.SpeechSynthesisServerXPC"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/SpeechSynthesis.framework/Versions/A/XPCServices/SpeechSynthesisServerXPC.xpc/Contents/MacOS/SpeechSynthesisServerXPC`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `Ubiquity Container Identifiers`, `com.apple.private.accessibility.visuals`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`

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

## Discuss SpeechSynthesisServerXPC

Seen it use too much CPU, or know what is missing here? [Open an issue about SpeechSynthesisServerXPC](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpeechSynthesisServerXPC%3A%20&process=SpeechSynthesisServerXPC) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpeechSynthesisServerXPC%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/speechsynthesisserverxpc.md)
