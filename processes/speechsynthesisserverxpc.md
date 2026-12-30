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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/speechsynthesisserverxpc)

## Is SpeechSynthesisServerXPC a virus?

The genuine SpeechSynthesisServerXPC is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.speech.SpeechSynthesisServerXPC"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ApplicationServices.framework/Versions/A/Frameworks/SpeechSynthesis.framework/Versions/A/XPCServices/SpeechSynthesisServerXPC.xpc/Contents/MacOS/SpeechSynthesisServerXPC`.

## What does SpeechSynthesisServerXPC do?

This XPC service inside SpeechSynthesis.framework, part of ApplicationServices, has a sandbox exception for looking up certain named system services; such services normally start on demand, and no launchd job was found. No Apple page or independent report describing its exact job was found.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Other**

- `Ubiquity Container Identifiers`
- `com.apple.private.accessibility.visuals`
- `com.apple.security.app-sandbox`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SpeechSynthesisServerXPC](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SpeechSynthesisServerXPC%3A%20&process=SpeechSynthesisServerXPC) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SpeechSynthesisServerXPC%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
