---
name: "CVMCompiler"
summary: "Compiles for CVMServer, the system service that turns OpenGL shaders into native code when an app renders them on the CPU."
summary_basis: reported
path: "/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/3600/CVMCompiler"
kind: agent
launchd_labels: ["com.apple.cvmsCompAgent3600_arm64_1","com.apple.cvmsCompAgent3600_arm64","com.apple.cvmsCompAgent3600_x86_64_1","com.apple.cvmsCompAgent3600_x86_64"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CVMCompiler

Compiles for CVMServer, the system service that turns OpenGL shaders into native code when an app renders them on the CPU.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apps that use OpenGL |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about CVMCompiler](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CVMCompiler%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CVMCompiler%3A%20&process=CVMCompiler) |

## What it does

Apple's man page calls it a daemon with no configuration options that users should not run manually. On this system, four launchd agents run it as the logged-in user, with job names for arm64 and x86\_64, and the binary, inside the OpenGL framework, links Apple's GPUCompiler framework.

**History.** The man page says that it first appeared in Mac OS X 10.6.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CVMCompiler"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/3600/CVMCompiler`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that need OpenGL shaders compiled for the CPU would probably misdraw, fail or crash. (inferred)

## Why it gets busy

- An app's OpenGL operation falls back from the GPU to software rendering, as a SideFX staff member explained for Houdini in 2016. ([reported](https://www.sidefx.com/forum/topic/42966))
- One user traced a spike to Firefox Nightly on Mac OS X 10.7.1 in 2011; the bug was closed without a confirmed cause. ([reported](https://bugzilla.mozilla.org/show_bug.cgi?id=687810))

**Normal or not?** The man page calls it transient, so it should come and go. SideFX staff said that seeing it run means OpenGL is using software rendering for some operation, which can make drawing very slow.

## What you can do

- Quit OpenGL apps one at a time and watch CVMCompiler in Activity Monitor to find the trigger. **Risk:** Unsaved work may be lost. (inferred)
- If you develop the app, an OpenGL profiler with a break on software fallback may help you find the cause. **Risk:** 2016 advice; the tool may not work on current macOS. ([reported](https://www.sidefx.com/forum/topic/42966))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.cvmsCompAgent3600_arm64_1`, `com.apple.cvmsCompAgent3600_arm64`, `com.apple.cvmsCompAgent3600_x86_64_1`, `com.apple.cvmsCompAgent3600_x86_64`.

## launchd jobs

- `com.apple.cvmsCompAgent3600_arm64_1` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent3600_arm64_1.plist`
- `com.apple.cvmsCompAgent3600_arm64` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent3600_arm64.plist`
- `com.apple.cvmsCompAgent3600_x86_64_1` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent3600_x86_64_1.plist`
- `com.apple.cvmsCompAgent3600_x86_64` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent3600_x86_64.plist`

## Security history

- [CVE-2021-30724](https://support.apple.com/HT212529), fixed in macOS Big Sur 11.4: A local attacker may be able to elevate their privileges. Apple does not name CVMCompiler. Trend Micro says CVMCompiler had the same issue as CVMServer and was also fixed. Apple names the component CVMS, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CVE-2021-30724: CVMServer Vulnerability in macOS and iOS](https://www.trendmicro.com/en_us/research/21/f/CVE-2021-30724_CVMServer_Vulnerability_in_macOS_and_iOS.html) (Trend Micro, 2021-06): Security research on the parent service; says CVMCompiler had the same flaw and was fixed.
2. [687810 - CVMCompiler consumes high CPU usage, Nightly freezes.](https://bugzilla.mozilla.org/show_bug.cgi?id=687810) (Mozilla Bugzilla, 2011): A user reports that Firefox Nightly froze and made CVMCompiler use high CPU on Mac OS X 10.7.1. Closed as incomplete.
3. [SideFX forum thread on Houdini 15 running slowly with CVMCompiler](https://www.sidefx.com/forum/topic/42966) (SideFX Forum, 2016-01-11): A vendor's staff member explains why the process appears and suggests an OpenGL profiler.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss CVMCompiler

Seen it use too much CPU, or know what is missing here? [Open an issue about CVMCompiler](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CVMCompiler%3A%20&process=CVMCompiler) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CVMCompiler%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cvmcompiler-opengl.md)
