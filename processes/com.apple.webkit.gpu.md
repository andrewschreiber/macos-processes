---
name: "com.apple.WebKit.GPU"
summary: "Draws web graphics and plays web media for Safari and other WebKit apps, separately from the web page processes."
summary_basis: reported
path: "/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.GPU.xpc/Contents/MacOS/com.apple.WebKit.GPU"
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

# com.apple.WebKit.GPU

Draws web graphics and plays web media for Safari and other WebKit apps, separately from the web page processes.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Safari, Apps that show web content with WebKit, Web video and audio, Canvas, WebGL and WebGPU pages, Camera and microphone use on websites |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.WebKit.GPU](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.GPU%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.GPU%3A%20&process=com.apple.WebKit.GPU) |

## What it does

WebKit developers created it mainly for security, so that a compromised page process no longer has direct access to the GPU and kernel. A WebKit developer says each app has one GPU process; for Safari, Activity Monitor can show it as "Safari Graphics and Media".

**History.** A WebKit project page last changed in January 2021 describes a staged move: 2D canvas first, with page drawing, WebGL and media still in progress. In June 2023 a WebKit development build showed the raw process name, which was fixed within days.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WebKit.GPU"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/WebKit.framework/Versions/A/XPCServices/com.apple.WebKit.GPU.xpc/Contents/MacOS/com.apple.WebKit.GPU`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably web graphics and media playback in the app that uses it. ([inferred](https://trac.webkit.org/wiki/GPUProcess))
- Open pages can reload when it crashes, as reported on an iOS 27 beta, not on macOS. ([reported](https://bugs.webkit.org/show_bug.cgi?id=321693))
- Probably camera and microphone capture on websites, which a WebKit developer says is done in this process. ([inferred](https://bugs.webkit.org/show_bug.cgi?id=268009))

## Why it gets busy

- Probably pages that draw a lot with canvas or play media. ([inferred](https://trac.webkit.org/wiki/GPUProcess))
- A WebGPU page left running on Safari 26: a bug made memory climb until the system ended the process. A fix landed in WebKit in December 2025. ([reported](https://bugs.webkit.org/show_bug.cgi?id=303203))
- An endless message retry loop, reported on one Intel Mac with Safari 26.6.1 and macOS 15.7.3. It caused interface stutter. A fix landed in WebKit in October 2026. ([reported](https://bugs.webkit.org/show_bug.cgi?id=323998))

**Normal or not?** High memory is not proof of a leak: a WebKit developer explained that graphics memory can be counted here instead of in the page process, with the same total. Memory that keeps climbing while one page stays open fits the WebGPU leak reported in 2025.

## What you can do

- If the log repeats "IPC::Signal::signal Could not send mach message, error 10000003" from this process, try fully quitting and reopening Safari. The report is unclear on whether this ends the loop. **Risk:** Unsaved form text can be lost; playback and calls in Safari end. ([reported](https://bugs.webkit.org/show_bug.cgi?id=323998))
- If memory climbs while a WebGPU page is open, closing it and installing the latest Safari or macOS update may help. The bug report does not say which release has the fix. **Risk:** Unsaved work in that page can be lost. ([inferred](https://bugs.webkit.org/show_bug.cgi?id=303203))

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 25, among them private user data (2), protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.tcc.delegated-services`

**Protected system storage:** `com.apple.rootless.storage.WebKitGPUSandbox`

**Other:** `com.apple.QuartzCore.webkit-end-points`, `com.apple.QuartzCore.webkit-limited-types`, `com.apple.aneuserd.private.allow`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.coreaudio.allow-vorbis-decode`, `com.apple.developer.hardened-process`, `com.apple.developer.videotoolbox.client-sandboxed-decoder`, `com.apple.mediaremote.external-artwork-validation`, `com.apple.private.coremedia.allow-fps-attachment`, `com.apple.private.disable.screencapturekit.alert`, `com.apple.private.gpu-restricted`, `com.apple.private.memory.ownership_transfer`, `com.apple.private.pac.exception`, `com.apple.private.screencapturekit.sharingsession`, `com.apple.private.security.message-filter`, `com.apple.private.webkit.use-xpc-endpoint`, `com.apple.runningboard.assertions.webkit`, `com.apple.security.cs.jit-write-allowlist`, `com.apple.security.fatal-exceptions`, `com.apple.security.hardened-process.checked-allocations.no-tagged-receive`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.sqlite.defensive`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS/iPadOS 26 memory leak in com.apple.Webkit.GPU process when running simple WebGPU app](https://bugs.webkit.org/show_bug.cgi?id=303203) (WebKit Bugzilla, 2025-11-27): A WebKit developer finds the leak's cause; a later comment covers a case the first fix missed.
2. [GPU process spins in infinite IPC retry loop after peer port dies (MACH\_SEND\_INVALID\_DEST), causing persistent UI stutter](https://bugs.webkit.org/show_bug.cgi?id=323998) (WebKit Bugzilla, 2026-09-11): Log messages, error counts and analysis of the retry loop, with the landed fix.
3. [REGRESSION (STP - ToT): 2.3x memory use increase on Figma](https://bugs.webkit.org/show_bug.cgi?id=269302) (WebKit Bugzilla, 2024-02-13): Developers discuss why memory can appear under the GPU process.
4. [Safari tab freeze and gpu process crash when calling canvas function drawimage/getimagedata/setimagedata from high resolution getUserMedia stream with several background tabs](https://bugs.webkit.org/show_bug.cgi?id=256366) (WebKit Bugzilla, 2023-05-05): Traces a crash with camera video and canvas to image memory kept too long.
5. [Regression: User-friendly name for the GPUProcess no longer gets set](https://bugs.webkit.org/show_bug.cgi?id=258600) (WebKit Bugzilla, 2023-06-27): Confirms that both names refer to the same process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss com.apple.WebKit.GPU

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.WebKit.GPU](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.WebKit.GPU%3A%20&process=com.apple.WebKit.GPU) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.WebKit.GPU%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.webkit.gpu.md)
