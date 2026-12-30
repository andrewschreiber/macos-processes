---
name: "ContextService"
summary: "Probably a Siri helper that analyzes text, such as language, dates and topics, for Apple's private ContextKit framework. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/ContextKit.framework/Versions/A/XPCServices/ContextService.xpc/Contents/MacOS/ContextService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContextService

Probably a Siri helper that analyzes text, such as language, dates and topics, for Apple's private ContextKit framework. Apple does not document it.

macOS 13 to 27 · Macs and VMs · XPC service, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/contextservice)

## Is ContextService a virus?

The genuine ContextService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.siri.context.service"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ContextKit.framework/Versions/A/XPCServices/ContextService.xpc/Contents/MacOS/ContextService`.

## What does ContextService do?

This XPC service (signing identifier com.apple.siri.context.service) has no launchd job, so it probably starts when another process asks ContextKit for work. It links NaturalLanguage and DataDetectorsCore, which suggests text analysis, and its entitlements mention Apple's downloadable assets and proactive event tracking, but no public source found explains their use.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Siri.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 4 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.proactive.eventtracker`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ContextService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContextService%3A%20&process=ContextService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContextService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
