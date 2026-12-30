---
name: "VTDecoderXPCService"
summary: "Decodes video for apps that use Apple's VideoToolbox framework, in a separate process so a decoder crash spares the app."
summary_basis: reported
path: "/System/Library/Frameworks/VideoToolbox.framework/Versions/A/XPCServices/VTDecoderXPCService.xpc/Contents/MacOS/VTDecoderXPCService"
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

# VTDecoderXPCService

Decodes video for apps that use Apple's VideoToolbox framework, in a separate process so a decoder crash spares the app.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Video playback in apps, Video editing, such as Adobe Premiere Pro, HEIC images, Apps that use VideoToolbox or AVFoundation |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about VTDecoderXPCService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VTDecoderXPCService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VTDecoderXPCService%3A%20&process=VTDecoderXPCService) |

## What it does

Apple says VideoToolbox decoders run in a sandboxed server with limited privileges but does not name the process there; its path inside VideoToolbox and its signing identifier, com.apple.coremedia.videodecoder, match that role. Security advisories name it as the process that handles MOV and HEIC files, and it has no launchd job of its own in this build.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coremedia.videodecoder"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/VideoToolbox.framework/Versions/A/XPCServices/VTDecoderXPCService.xpc/Contents/MacOS/VTDecoderXPCService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- If the decoder crashes, the app gets a decode error instead of crashing. ([documented](https://developer.apple.com/videos/play/wwdc2020/10090/))
- VideoToolbox playback or editing would probably stop or show errors until the app starts a new decode session. (inferred)

## Why it gets busy

- Editing or playing video. A Premiere Pro user reported high memory use by this process and poor playback while editing; no cause was confirmed. ([reported](https://community.adobe.com/bug-reports-728/is-vtdecoderxpcservice-supposed-to-be-this-high-while-editing-1330843))
- Probably software decoding, when the Mac has no hardware decoder for the format or the app turns off hardware decoding, which Apple says is the default where supported. ([inferred](https://developer.apple.com/videos/play/wwdc2020/10090/))

## What you can do

- Pause or close apps and browser tabs that show video, one at a time, to find the one that asks for the decoding. **Risk:** Playback stops in closed apps. Save open projects first. (inferred)
- In Premiere Pro, an Adobe moderator suggested closing browsers and other media apps, turning off iCloud Photos, and checking whether the Asana app is installed. Nobody in the thread confirmed that this helped. **Risk:** Turning off iCloud Photos stops photo syncing on this Mac. First check where your originals are stored. ([reported](https://community.adobe.com/bug-reports-728/is-vtdecoderxpcservice-supposed-to-be-this-high-while-editing-1330843))

## What it can reach

- **Entitlements:** 6. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.private.codec-registry`, `com.apple.private.proreshw`, `com.apple.security.cs.disable-library-validation`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.hardened-process.hardened-heap`

</details>

## Security history

- [CVE-2024-40841](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: Processing a maliciously crafted video file may lead to unexpected app termination. Apple names the component AppleVA, not this process.
- [CVE-2024-44154](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: Processing a maliciously crafted file may lead to unexpected app termination. Apple names the component AppleGraphicsControl, not this process.
- [CVE-2024-44160](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: Processing a maliciously crafted texture may lead to unexpected app termination. Apple names the component Intel Graphics Driver, not this process.
- [CVE-2024-27829](https://support.apple.com/en-us/HT214106), fixed in macOS Sonoma 14.5: Processing a file may lead to unexpected app termination or arbitrary code execution. Apple names the component AppleVA, not this process.
- [CVE-2023-42902](https://support.apple.com/HT214036), fixed in macOS Sonoma 14.2: Processing a maliciously crafted file may lead to unexpected app termination or arbitrary code execution. Apple names the component AppleGraphicsControl, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple macOS VideoToolbox Out-Of-Bounds Write Remote Code Execution Vulnerability](https://zerodayinitiative.com/advisories/ZDI-24-965) (Zero Day Initiative, 2024-07-26): Ties CVE-2024-27829 to this process, which Apple's release notes do not do.
2. [ZDI-24-207: Apple macOS VideoToolbox HEIC flaw (CVE-2023-42902)](https://zerodayinitiative.com/advisories/ZDI-24-207) (Zero Day Initiative, 2024-02-26): Shows that this process also handles HEIC images.
3. [Is VTDecoderXPCService supposed to be this high while editing](https://community.adobe.com/bug-reports-728/is-vtdecoderxpcservice-supposed-to-be-this-high-while-editing-1330843) (Adobe Community, 2024-02-16): Premiere Pro users compare high memory use, with Adobe staff replies. No fix was confirmed.
4. [videotoolbox h264 decoder regression in iOS 15 / Apple Silicon](https://developer.apple.com/forums/thread/705674) (Apple Developer Forums, 2022-05): Log lines from this process when H.264 decoding fails on iOS 15 and macOS 12.3.
5. [WWDC20 session 10090 (VideoToolbox decoding)](https://developer.apple.com/videos/play/wwdc2020/10090/) (developer.apple.com, 2020): Apple on why decoders run in a separate process and how apps control hardware decoding.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss VTDecoderXPCService

Seen it use too much CPU, or know what is missing here? [Open an issue about VTDecoderXPCService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=VTDecoderXPCService%3A%20&process=VTDecoderXPCService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22VTDecoderXPCService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/vtdecoderxpcservice.md)
