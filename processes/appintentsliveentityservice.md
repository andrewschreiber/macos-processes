---
name: "AppIntentsLiveEntityService"
summary: "Probably a helper for Apple's App Intents system that gets current data items, called entities, from apps for macOS."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppIntentsLiveEntitySupport.framework/XPCServices/AppIntentsLiveEntityService.xpc/Contents/MacOS/AppIntentsLiveEntityService"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppIntentsLiveEntityService

Probably a helper for Apple's App Intents system that gets current data items, called entities, from apps for macOS.

macOS 27 · Macs and VMs · XPC service, runs as root

[Web page with charts](https://usesour.com/docs/macos/appintentsliveentityservice)

## Is AppIntentsLiveEntityService a virus?

The genuine AppIntentsLiveEntityService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.appintents.LiveEntityService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppIntentsLiveEntitySupport.framework/XPCServices/AppIntentsLiveEntityService.xpc/Contents/MacOS/AppIntentsLiveEntityService`.

## What does AppIntentsLiveEntityService do?

This XPC service in the private framework AppIntentsLiveEntitySupport has no launchd job or public Apple description that we could find. Its entitlements (App Intents connections and extension hosting, the linkd registry, launching processes through RunningBoard, read access to appprotectiond) suggest that it can start an app or its extension to handle a request and checks whether an app is locked or hidden.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 6.3 to 6.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 12. They show what it may do, not what it does.

<details><summary>All 12 entitlements</summary>

**Other**

- `com.apple.appprotectiond.guard.access`
- `com.apple.appprotectiond.read.access`
- `com.apple.frontboard.launchapplications`
- `com.apple.linkd.registry`
- `com.apple.linkd.transcript.privileged`
- `com.apple.private.appintents.connection`
- `com.apple.private.appintents.extension-host`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.protected-system-container`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.security.system-container`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AppIntentsLiveEntityService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppIntentsLiveEntityService%3A%20&process=AppIntentsLiveEntityService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppIntentsLiveEntityService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
