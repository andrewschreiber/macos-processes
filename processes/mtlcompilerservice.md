---
name: "MTLCompilerService"
summary: "Compiles Metal shaders, small GPU programs, at run time for apps, in a helper process separate from the app."
summary_basis: reported
path: "/System/Library/Frameworks/Metal.framework/Versions/A/XPCServices/MTLCompilerService.xpc/Contents/MacOS/MTLCompilerService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MTLCompilerService

Compiles Metal shaders, small GPU programs, at run time for apps, in a helper process separate from the app.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Metal graphics, Games and game engines, 3D and rendering apps such as Rhino |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about MTLCompilerService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MTLCompilerService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MTLCompilerService%3A%20&process=MTLCompilerService) |

## What it does

It is an XPC service inside Apple's Metal framework. On macOS 27.3 it carries Apple's hardened process and hardened heap entitlements.

**History.** It existed by July 2015, when a developer posted its iOS 8.4 crash log. A user reported it crashing during shader compilation on macOS 10.13.6 in 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MTLCompilerService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Metal.framework/Versions/A/XPCServices/MTLCompilerService.xpc/Contents/MacOS/MTLCompilerService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 26.1 MB in 3 copies |
| CPU time, idle desktop | 0.12 s in 30 minutes, 1.59 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 3 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Shader compilation in the app can fail when the service crashes. In a Dolphin emulator report on macOS 10.13.6, the game then drew without shaders. ([reported](https://bugs.dolphin-emu.org/issues/11502))

## Why it gets busy

- An app compiles many GPU programs. A Rhino 8 user saw about 70 to 75% CPU per instance and more than 3 GB of memory while Rhino built its Cycles render kernels. ([reported](https://discourse.mcneel.com/t/rhinocycles-kernel-compiler-keeps-running-after-closing-high-cpu-usage/214212))
- The GPU driver changed, for example after a macOS update, which a Rhino developer says makes Rhino recompile its render kernels. ([reported](https://discourse.mcneel.com/t/rhinocycles-kernel-compiler-keeps-running-after-closing-high-cpu-usage/214212))
- A user in Apple's community forum reported memory use up to about 2 GB on macOS 26.0.1. No confirmed cause was found. ([reported](https://web.archive.org/web/20261119071134/https://discussions.apple.com/thread/256157610), not rechecked)

**Normal or not?** For Rhino, long work that ends by itself is expected: one user saw about 8 to 12 minutes, and a Rhino developer says its kernel compiler stops itself after 30 minutes. No general limit for other apps was found.

## What you can do

- If Rhino started the work, let the kernel compile finish. The user who reported the load saw it end after about 8 to 12 minutes, following a reinstall and update of Rhino. **Risk:** CPU and memory use stay high until it ends. Killing the process helped that user only briefly, as it restarted at once. ([reported](https://discourse.mcneel.com/t/rhinocycles-kernel-compiler-keeps-running-after-closing-high-cpu-usage/214212))
- If it crashes, take a sysdiagnose right away and send it with the MTLCompilerService crash logs through Feedback Assistant. Developers should add the shader source. **Risk:** Does not fix the crash. A sysdiagnose holds detailed system logs, so check it before sharing it with anyone but Apple. ([documented](https://developer.apple.com/forums/thread/772346))

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.security.hardened-process.hardened-heap`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [RhinoCycles kernel compiler keeps running after closing -\> high CPU usage](https://discourse.mcneel.com/t/rhinocycles-kernel-compiler-keeps-running-after-closing-high-cpu-usage/214212) (McNeel Forum, 2026-01-05): A Rhino developer explains what starts and stops the compile.
2. [Shader compiler crash on MacOS Sequoia+Radeon](https://developer.apple.com/forums/thread/772346) (Apple Developer Forums, 2025): An Apple engineer lists what to attach to a shader compiler crash report.
3. [Runtime shader compiler crash & compiler connection failed error](https://developer.apple.com/forums/thread/8450) (Apple Developer Forums, 2015-07): Has an iOS 8.4 crash log of the service, with parent process and stack.
4. [Emulator Issues \#11502](https://bugs.dolphin-emu.org/issues/11502) (Dolphin Emulator Issue Tracker, 2018-12-27): Shows how a game looks when the service crashes on macOS 10.13.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss MTLCompilerService

Seen it use too much CPU, or know what is missing here? [Open an issue about MTLCompilerService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MTLCompilerService%3A%20&process=MTLCompilerService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MTLCompilerService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mtlcompilerservice.md)
