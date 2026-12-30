---
name: "MessagesAirlockService"
summary: "Probably a locked-down Messages helper that decodes untrusted audio, images or video outside the main app, under Apple's BlastDoor protection."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/MessagesAirlockService.xpc/Contents/MacOS/MessagesAirlockService"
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

# MessagesAirlockService

Probably a locked-down Messages helper that decodes untrusted audio, images or video outside the main app, under Apple's BlastDoor protection.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/messagesairlockservice)

## Is MessagesAirlockService a virus?

The genuine MessagesAirlockService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MessagesAirlockService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/MessagesAirlockService.xpc/Contents/MacOS/MessagesAirlockService`.

## What does MessagesAirlockService do?

This XPC service in Apple's private MessagesBlastDoorSupport framework links BlastDoor, which Apple says isolates, parses, transcodes and validates untrusted Messages data to help prevent attacks needing no user interaction. Its media frameworks and AMR audio entitlement suggest media handling, and other entitlements point to a hardened memory heap, an embedded sandbox profile, and disabled PDF and in-memory font handling, but no source found describes this exact process.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Messages.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 18. They show what it may do, not what it does.

<details><summary>All 18 entitlements</summary>

**Other**

- `com.apple.coreaudio.LoadDecodersInProcess`
- `com.apple.coreaudio.allow-amr-decode`
- `com.apple.coregraphics.disableinmemoryfonts`
- `com.apple.coregraphics.disablepdf`
- `com.apple.developer.hardened-process`
- `com.apple.developer.hardened-process.hardened-heap`
- `com.apple.developer.web-browser-engine.restrict.notifyd`
- `com.apple.pac.shared_region_id`
- `com.apple.private.darwin-notification.introspect`
- `com.apple.private.disable-log-mach-ports`
- `com.apple.private.pac.exception`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.enable-state-flags`
- `com.apple.private.security.message-filter`
- `com.apple.private.security.mutable-state-flags`
- `com.apple.security.hardened-process.containment.ipc`
- `com.apple.security.hardened-process.containment.vm.cow-defeatured`
- `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about MessagesAirlockService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MessagesAirlockService%3A%20&process=MessagesAirlockService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MessagesAirlockService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
