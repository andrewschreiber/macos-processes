---
name: "AUCrashHandlerService"
summary: "Probably an AudioToolbox helper that deals with crash reports for Audio Unit plug-ins. Apple does not document it."
summary_basis: inferred
path: "/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AUCrashHandlerService.xpc/Contents/MacOS/AUCrashHandlerService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AUCrashHandlerService

Probably an AudioToolbox helper that deals with crash reports for Audio Unit plug-ins. Apple does not document it.

macOS 15, 26, 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/aucrashhandlerservice)

## Is AUCrashHandlerService a virus?

The genuine AUCrashHandlerService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.audio.AUCrashHandlerService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AudioToolbox.framework/XPCServices/AUCrashHandlerService.xpc/Contents/MacOS/AUCrashHandlerService`.

## What does AUCrashHandlerService do?

This XPC service is not a launchd job of its own; its only entitlement, com.apple.osanalytics.canusediagnosticmonitor, and its link to OSAServicesClient suggest that it works with the macOS diagnostic report system. The Audio Unit part is inferred from its name and location, and no public source describing it was found.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.osanalytics.canusediagnosticmonitor`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AUCrashHandlerService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AUCrashHandlerService%3A%20&process=AUCrashHandlerService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AUCrashHandlerService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
