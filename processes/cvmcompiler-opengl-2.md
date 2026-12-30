---
name: "CVMCompiler"
summary: "Core Virtual Machine Compiler, a short-lived helper in Apple's OpenGL framework that carries out tasks from CVMServer."
summary_basis: documented
path: "/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/CVMCompiler"
kind: agent
launchd_labels: ["com.apple.cvmsCompAgent_x86_64_1","com.apple.cvmsCompAgent_x86_64"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CVMCompiler

Core Virtual Machine Compiler, a short-lived helper in Apple's OpenGL framework that carries out tasks from CVMServer.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/cvmcompiler-opengl-2)

## Why is CVMCompiler using so much CPU?

- An app's OpenGL operation falls back to software rendering, according to a SideFX staff member in 2016. ([sidefx.com](https://www.sidefx.com/forum/topic/42966), reported)
- A Firefox Nightly user on OS X 10.7.1 saw 70 to 80% CPU while the browser froze; the bug was closed without a known cause. ([bugzilla.mozilla.org](https://bugzilla.mozilla.org/show_bug.cgi?id=687810), reported)

## What you can do

- For app developers: run the app under Apple's OpenGL profiler with a break on software fallback to find the operation that triggers it. **Risk:** Diagnosis only; 2016 advice, and the profiler may not work on current macOS. ([sidefx.com](https://www.sidefx.com/forum/topic/42966), reported)

## Is CVMCompiler a virus?

The genuine CVMCompiler is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CVMCompiler"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/CVMCompiler`.

## Can I disable CVMCompiler?

- OpenGL work that CVMServer hands to it would probably fail or stall. (inferred)

## What does CVMCompiler do?

Apple's man page lists no configuration options, says users should not run it manually, and does not say what the tasks are. On macOS 27.3, launchd defines two on-demand style services for it, com.apple.cvmsCompAgent\_x86\_64 and com.apple.cvmsCompAgent\_x86\_64\_1, both run as the logged-in user.

**Starts.** On demand.

**Connected with.** Apps that draw with OpenGL.

**History.** It first appeared in Mac OS X 10.6, per the man page. In 2021, Trend Micro reported that it shared a flaw with CVMServer (CVE-2021-30724) and that Apple had fixed both.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.cvmsCompAgent_x86_64_1`, `com.apple.cvmsCompAgent_x86_64`.

## launchd jobs

- `com.apple.cvmsCompAgent_x86_64_1` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent_x86_64_1.plist`
- `com.apple.cvmsCompAgent_x86_64` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.cvmsCompAgent_x86_64.plist`

## Security history

- [CVE-2021-30724](https://support.apple.com/en-us/103131), fixed in macOS Big Sur 11.4: A local attacker may be able to elevate their privileges. Apple names the component CVMS, not this process.

## Discussion elsewhere

1. [CVE-2021-30724: CVMServer Vulnerability in macOS and iOS](https://www.trendmicro.com/en_us/research/21/f/CVE-2021-30724_CVMServer_Vulnerability_in_macOS_and_iOS.html) (Trend Micro, 2021-06-03): Explains how CVMServer works and the shared flaw, fixed in 2021.
2. [Houdini forum thread about slowness and CVMCompiler](https://www.sidefx.com/forum/topic/42966) (SideFX Forums, 2016-01-11): A SideFX staff member links it to OpenGL software fallback and suggests how to trace it.
3. [687810 - CVMCompiler consumes high CPU usage, Nightly freezes.](https://bugzilla.mozilla.org/show_bug.cgi?id=687810) (Mozilla Bugzilla, 2011-09-20): An early report of high CPU use tied to a browser, closed as incomplete.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CVMCompiler](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CVMCompiler%3A%20&process=CVMCompiler) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CVMCompiler%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
