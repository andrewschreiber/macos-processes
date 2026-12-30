---
name: "VTEncoderXPCService"
summary: "Encodes video for apps that use Apple's VideoToolbox framework, for example during video calls, screen recording or export."
summary_basis: reported
path: "/System/Library/Frameworks/VideoToolbox.framework/Versions/A/XPCServices/VTEncoderXPCService.xpc/Contents/MacOS/VTEncoderXPCService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# VTEncoderXPCService

Encodes video for apps that use Apple's VideoToolbox framework, for example during video calls, screen recording or export.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/vtencoderxpcservice)

## Why is VTEncoderXPCService using so much CPU?

- An app is encoding video. A Vuo user saw high CPU use when recording to non-H.264 formats such as ProRes and JPEG. ([community.vuo.org](https://community.vuo.org/t/vtencoderxpcservice-chews-cpu-when-recording-to-formats-other-than-h264/6776), reported, not rechecked)
- Microsoft Teams video calls. In 2024 one M1 Pro MacBook user saw a single instance reach about 20 GB of memory. ([techcommunity.microsoft.com](https://techcommunity.microsoft.com/discussions/microsoftteams/teams-for-mac-causes-vtencoderxpcservice-to-use-large-amounts-of-memory-during-v/4117771/replies/4146799), reported)
- An app never ends its encoding session, as the iOS Simulator helper in older Claude Desktop versions did after simulator shutdown. ([github.com](https://github.com/anthropics/claude-code/issues/94520), reported)

**Normal or not?** Load should follow an app that is encoding video. In one logged problem case, the encoder kept running at 0 input frames per second after its source was gone.

## What you can do

- Finish or stop the recording, export or video call, then quit the app responsible if the process stays busy. **Risk:** Quitting can lose an unfinished export or recording, or end a call. (inferred)
- If you use the iOS Simulator view in Claude Desktop, update the app: 2.110.0 fixes the leak, and from 2.7032.0 the live view ends when the simulator shuts down. **Risk:** No risk named; does not help if another app is using the encoder. ([github.com](https://github.com/anthropics/claude-code/issues/94520), reported)

## Is VTEncoderXPCService a virus?

The genuine VTEncoderXPCService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.coremedia.videoencoder"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/VideoToolbox.framework/Versions/A/XPCServices/VTEncoderXPCService.xpc/Contents/MacOS/VTEncoderXPCService`.

## Can I disable VTEncoderXPCService?

- Video exports, recordings or outgoing call video that use it would probably fail or stop. (inferred)

## What does VTEncoderXPCService do?

macOS starts this service, part of VideoToolbox.framework, when an app needs it. Its entitlements name com.apple.aveservice and proreshw, probably for access to the hardware video encoder and ProRes hardware, and disable library validation, so it may load code that Apple did not sign.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Video calls, such as Microsoft Teams, Video conversion, such as HandBrake with a VideoToolbox encoder, Movie recording in apps, such as Vuo, Live iOS Simulator view in Claude Desktop.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.aveservice.access-allowed`
- `com.apple.private.codec-registry`
- `com.apple.private.proreshw`
- `com.apple.security.cs.disable-library-validation`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [iOS Simulator panel helper keeps encoding forever after the simulator is shut down: unbounded VTEncoderXPCService growth](https://github.com/anthropics/claude-code/issues/94520) (GitHub, 2026-09-15): Logs tying encoder memory to the client app, with a fix confirmed by the app's maintainer.
2. [Encode in software during tests to avoid a hardware encoder kernel panic](https://github.com/dixmcmillan/markclip/pull/5) (GitHub, 2026-10): A developer's analysis of an M3 Pro kernel panic on macOS 27.0.1, linked to an orphaned encoder session.
3. [Teams for Mac causes VTEncoderXPCService to use large amounts of memory during video calls](https://techcommunity.microsoft.com/discussions/microsoftteams/teams-for-mac-causes-vtencoderxpcservice-to-use-large-amounts-of-memory-during-v/4117771/replies/4146799) (Microsoft Tech Community, 2024-04-18): Compares memory use in two Teams versions; root cause not found.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about VTEncoderXPCService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VTEncoderXPCService%3A%20&process=VTEncoderXPCService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VTEncoderXPCService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
