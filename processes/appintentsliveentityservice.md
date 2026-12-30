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

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about AppIntentsLiveEntityService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppIntentsLiveEntityService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppIntentsLiveEntityService%3A%20&process=AppIntentsLiveEntityService) |

## What it does

This XPC service in the private framework AppIntentsLiveEntitySupport has no launchd job or public Apple description that we could find. Its entitlements (App Intents connections and extension hosting, the linkd registry, launching processes through RunningBoard, read access to appprotectiond) suggest that it can start an app or its extension to handle a request and checks whether an app is locked or hidden.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.appintents.LiveEntityService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppIntentsLiveEntitySupport.framework/XPCServices/AppIntentsLiveEntityService.xpc/Contents/MacOS/AppIntentsLiveEntityService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 6.3 to 6.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 12. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.appprotectiond.guard.access`, `com.apple.appprotectiond.read.access`, `com.apple.frontboard.launchapplications`, `com.apple.linkd.registry`, `com.apple.linkd.transcript.privileged`, `com.apple.private.appintents.connection`, `com.apple.private.appintents.extension-host`, `com.apple.private.security.daemon-container`, `com.apple.private.security.protected-system-container`, `com.apple.runningboard.launchprocess`, `com.apple.runningboard.process-state`, `com.apple.security.system-container`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AppIntentsLiveEntityService

Seen it use too much CPU, or know what is missing here? [Open an issue about AppIntentsLiveEntityService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppIntentsLiveEntityService%3A%20&process=AppIntentsLiveEntityService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppIntentsLiveEntityService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appintentsliveentityservice.md)
