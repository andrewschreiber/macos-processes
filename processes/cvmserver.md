---
name: "CVMServer"
summary: "Root system daemon that compiles OpenGL shaders into native code when an app draws OpenGL on the CPU."
summary_basis: reported
path: "/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/CVMServer"
kind: daemon
launchd_labels: ["com.apple.cvmsServ"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CVMServer

Root system daemon that compiles OpenGL shaders into native code when an app draws OpenGL on the CPU.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/cvmserver)

## Why is CVMServer using so much CPU?

- A program renders OpenGL shaders on the CPU and has CVMServer compile them. ([theori.io](https://theori.io/blog/binary-searching-into-cvmserver), reported)

## What you can do

- For repeated CVMServer crash reports on macOS 11 with an M1 Mac, turn off the screen saver. Some users said this stopped the crashes; another said it was not involved. **Risk:** Not a confirmed fix. No screen saver; keep display sleep and lock settings on so the Mac still locks. ([discussions.apple.com](https://web.archive.org/web/20261116233950/https://discussions.apple.com/thread/252429121), reported, not rechecked)

## Is CVMServer a virus?

The genuine CVMServer is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CVMServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/OpenGL.framework/Versions/A/Libraries/CVMServer`.

## Can I disable CVMServer?

- Programs would probably fail to compile OpenGL shaders rendered on the CPU. ([theori.io](https://theori.io/blog/binary-searching-into-cvmserver), inferred)

## What does CVMServer do?

Apple's man page says only that the Core Virtual Machine Server handles generic task execution in a slave process. Theori researchers say it returns compiled code as executable memory pages, which fits its just-in-time entitlements, and Trend Micro names the OpenCL framework as a frequent client.

**Starts.** On demand.

**Connected with.** OpenGL apps that render on the CPU, OpenCL apps.

**History.** It first appeared in Mac OS X 10.6, per the man page. In February 2021, WebKit removed web content processes' access to its Mach service when the GPU Process is enabled.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.cvmsServ`.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.cvms`

**Other**

- `com.apple.security.cs.allow-jit`
- `jit-codesigning`

</details>

## launchd jobs

- `com.apple.cvmsServ` (daemon): `/System/Library/LaunchDaemons/com.apple.cvmsServ.plist`

## Security history

- [CVE-2022-26721](https://support.apple.com/en-us/HT213257), fixed in macOS 12.4: A malicious application may be able to gain root privileges. Apple names the component CVMS, not this process.
- [CVE-2022-26722](https://support.apple.com/en-us/HT213257), fixed in macOS 12.4: A malicious application may be able to gain root privileges. Apple names the component CVMS, not this process.
- [CVE-2021-30832](https://support.apple.com/en-md/103147), fixed in macOS 11.6: A local attacker may be able to elevate their privileges. Apple names the component CVMS, not this process.
- [CVE-2021-30724](https://support.apple.com/en-us/HT212529), fixed in macOS 11.4: A local attacker may be able to elevate their privileges. Apple names the component CVMS, not this process.

## Discussion elsewhere

1. [\[macOS\] Remove access to com.apple.cvmsServ](https://bugs.webkit.org/show_bug.cgi?id=221336) (WebKit Bugzilla, 2021-02-03): Dates WebKit's cutoff of web content processes.
2. [Apple macOS CVMServer Use-After-Free Privilege Escalation Vulnerability](https://zerodayinitiative.com/advisories/ZDI-22-355) (Zero Day Initiative, 2022-02-16): Ties CVE-2021-30832 to CVMServer and gives the disclosure dates.
3. [Apple macOS CVMServer Integer Overflow Privilege Escalation Vulnerability](https://zerodayinitiative.com/advisories/ZDI-21-794) (Zero Day Initiative, 2021-07-13): Ties CVE-2021-30724 to CVMServer and explains the flaw type.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CVMServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CVMServer%3A%20&process=CVMServer) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CVMServer%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
