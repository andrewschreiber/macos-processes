---
name: "UnknownSendersBlastDoorService"
summary: "Probably the isolated BlastDoor instance that parses messages from unknown senders, so a malicious one cannot easily reach the rest of macOS."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/UnknownSendersBlastDoorService.xpc/Contents/MacOS/UnknownSendersBlastDoorService"
kind: XPC service
launchd_labels: []
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UnknownSendersBlastDoorService

Probably the isolated BlastDoor instance that parses messages from unknown senders, so a malicious one cannot easily reach the rest of macOS.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Messages, iMessage |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about UnknownSendersBlastDoorService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UnknownSendersBlastDoorService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UnknownSendersBlastDoorService%3A%20&process=UnknownSendersBlastDoorService) |

## What it does

Apple says BlastDoor isolates, parses, transcodes and validates untrusted data arriving in Messages, Apple Identity Services and other vectors, with distinct instances for known and unknown senders in Messages, but it does not name this process. The file is an XPC service inside the MessagesBlastDoorSupport framework, links the BlastDoor framework, and has entitlements that turn on hardened process protections and disable Core Graphics PDF support and in-memory fonts.

**History.** Apple says BlastDoor is included in macOS 11 and later; no source found says when this separate process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UnknownSendersBlastDoorService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MessagesBlastDoorSupport.framework/Versions/A/XPCServices/UnknownSendersBlastDoorService.xpc/Contents/MacOS/UnknownSendersBlastDoorService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Messages from unknown senders would probably not be processed or shown correctly. (inferred)

## Why it gets busy

- Probably incoming messages from people the Mac does not treat as known senders, especially with content to decode. (inferred)

## What it can reach

- **Entitlements:** 18. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.coreaudio.LoadDecodersInProcess`, `com.apple.coregraphics.disableinmemoryfonts`, `com.apple.coregraphics.disablepdf`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.developer.web-browser-engine.restrict.notifyd`, `com.apple.pac.shared_region_id`, `com.apple.posterboardservices.disallowArchivingAppleArchive`, `com.apple.private.darwin-notification.introspect`, `com.apple.private.disable-log-mach-ports`, `com.apple.private.pac.exception`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.enable-state-flags`, `com.apple.private.security.message-filter`, `com.apple.private.security.mutable-state-flags`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.security.hardened-process.containment.vm.cow-defeatured`, `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [A Look at iMessage in iOS 14](https://projectzero.google/2021/01/a-look-at-imessage-in-ios-14.html) (Google Project Zero, 2021-01-28): Explains the original BlastDoor design, sandbox and crash throttling on macOS 11.1, without mentioning unknown senders.
2. [BlastDoor for Messages and IDS](https://support.apple.com/guide/security/blastdoor-for-messages-and-ids-secd3c881cee/web) (Apple Platform Security, 2024-05-07): Apple's description of BlastDoor and its split between known and unknown senders.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss UnknownSendersBlastDoorService

Seen it use too much CPU, or know what is missing here? [Open an issue about UnknownSendersBlastDoorService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UnknownSendersBlastDoorService%3A%20&process=UnknownSendersBlastDoorService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UnknownSendersBlastDoorService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/unknownsendersblastdoorservice.md)
