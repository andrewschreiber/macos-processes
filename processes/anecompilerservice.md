---
name: "ANECompilerService"
summary: "Compiles machine learning models for the Apple Neural Engine when an app loads one that has no cached compiled copy."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/AppleNeuralEngine.framework/XPCServices/ANECompilerService.xpc/Contents/MacOS/ANECompilerService"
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

# ANECompilerService

Compiles machine learning models for the Apple Neural Engine when an app loads one that has no cached compiled copy.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/anecompilerservice)

## Why is ANECompilerService using so much CPU?

- An app loads a Core ML model for the first time or with a new configuration. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2023/10049/), documented)
- The system deleted the cached copy because of low disk space, a system update, or a changed model. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2023/10049/), documented)
- The compile fails. Core ML does not cache the failure, so every launch of the app repeats it. ([developer.apple.com](https://developer.apple.com/forums/thread/856356), reported)
- A large Whisper encoder loads on an M6 Mac. One report on macOS 27.0.1 and 27.2 shows 20 minutes or more and tens of GB of swap files. ([github.com](https://github.com/argmaxinc/argmax-oss-swift/issues/560), reported)
- Models with long unrolled recurrent layers load on an M6 Mac. A developer saw compile time grow with the number of steps. ([developer.apple.com](https://developer.apple.com/forums/thread/850058), reported)

**Normal or not?** A burst of work at a model's first load is expected. The same long wait at every launch of one app points to a failed compile or a lost cache.

## What you can do

- Find the app that is loading a model and, if it allows, choose GPU instead of Neural Engine, a workaround developers in this thread use in their own apps. **Risk:** The model may run slower. Not every app has this option. ([developer.apple.com](https://developer.apple.com/forums/thread/850058), reported)
- If the compile keeps returning, free up disk space, because the system deletes the model cache when space runs short. **Risk:** None, but the next load still has to compile once. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2023/10049/), documented)
- In a Whisper app on an M6 Mac, choose openai\_whisper-large-v3-v20240930 over its turbo variant, as the maintainer suggests. **Risk:** The app must offer it; needs a new download, and the maintainer says one optimization is off. ([github.com](https://github.com/argmaxinc/argmax-oss-swift/issues/560), reported)
- If one compile hangs for a very long time, force quit ANECompilerService in Activity Monitor. Several whisper.cpp users say their job then finished. **Risk:** Cuts the compile short; users report that the hang can return on the next run. ([github.com](https://github.com/ggml-org/whisper.cpp/issues/773), reported)

## Is ANECompilerService a virus?

The genuine ANECompilerService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ANECompilerService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleNeuralEngine.framework/XPCServices/ANECompilerService.xpc/Contents/MacOS/ANECompilerService`.

## Can I disable ANECompilerService?

- Models without a cached copy probably cannot be prepared for the Neural Engine, so apps may wait, fail, or use the CPU or GPU. (inferred)
- When the compiler refuses a model, Core ML can silently run it on the CPU instead. ([developer.apple.com](https://developer.apple.com/forums/thread/856356), reported)

## What does ANECompilerService do?

This XPC service in Apple's private AppleNeuralEngine framework links the ANECompiler framework and, per published security research, is called by the aned daemon. Core ML splits a model between compute devices and compiles each part for its device, which Apple calls device specialization; the work comes from the app that loads the model, though the CPU time shows here.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Apps that run Core ML models on the Mac, Dictation and transcription apps that use Whisper or Parakeet models, On-device image generation, such as Stable Diffusion, Background removal tools such as rembg.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 10, among them protected system storage (3). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.rootless.storage.ane_model_cache`
- `com.apple.rootless.storage.triald`

**Other**

- `com.apple.PerfPowerServices.data-donation`
- `com.apple.developer.hardened-process`
- `com.apple.private.coreml.decypt_allowed`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `platform-application`
- `seatbelt-profiles`

</details>

## Files

- `/Library/Caches/com.apple.aned/`: One report saw the compiler's temporary swap files here, unlinked at once, so only the falling free space shows. ([source](https://github.com/argmaxinc/argmax-oss-swift/issues/560))
- `~/Library/Caches/<app bundle ID>/com.apple.e5rt.e5bundlecache`: One app's compiled Core ML model cache, as seen with TypeWhisper; macOS can purge it, which leads to a new compile. ([source](https://github.com/TypeWhisper/typewhisper-mac/issues/1605))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [large-v3-turbo AudioEncoder on M6: first ANE load takes 20+ min and writes tens of GB of swap (Apple ANE compiler bug)](https://github.com/argmaxinc/argmax-oss-swift/issues/560) (GitHub, 2026-11-04): Measures a runaway compile on M6 that fills the disk, with a proposed cause and an alternative model.
2. [Neural Engine compiler fails ("Graph traversal failure", Code=22) on a slice of a concat; the model silently falls back to the CPU](https://developer.apple.com/forums/thread/856356) (Apple Developer Forums, 2026-11): How to watch the compiler's log, and which model pattern makes it fail on an M2 Pro.
3. [iPhone 18 Pro: First Core ML load on Neural Engine up to 65× slower than on iPhone 17 Pro](https://developer.apple.com/forums/thread/850058) (Apple Developer Forums, 2026-10): Load timings, M6 Mac results, and an Apple engineer's reply about improvement in iOS 27.2 Beta 4.
4. [Dictation stalls ~30s when macOS purges the Core ML compiled model cache (recompile happens mid-dictation)](https://github.com/TypeWhisper/typewhisper-mac/issues/1605) (GitHub, 2026-10-15): Links a dictation stall to a purged model cache on a Mac with about 11 GB free. The app has since been changed.
5. [\[BUG\] client stuck on anecompilerservice execution](https://github.com/danielgatis/rembg/issues/677) (GitHub, 2024-10-07): The same hang in a background removal tool on macOS 14.5. The reporter suspects onnxruntime.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ANECompilerService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ANECompilerService%3A%20&process=ANECompilerService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ANECompilerService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
