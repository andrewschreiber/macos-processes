---
name: "IDSBlastDoorService"
summary: "Probably the isolated helper that checks untrusted data arriving through Apple Identity Services (IDS), making attacks by malicious messages harder."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IDSBlastDoorSupport.framework/Versions/A/XPCServices/IDSBlastDoorService.xpc/Contents/MacOS/IDSBlastDoorService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IDSBlastDoorService

Probably the isolated helper that checks untrusted data arriving through Apple Identity Services (IDS), making attacks by malicious messages harder.

| | |
|---|---|
| Kind | XPC service |
| Runs as | logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple Identity Services (IDS), BlastDoor |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about IDSBlastDoorService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IDSBlastDoorService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IDSBlastDoorService%3A%20&process=IDSBlastDoorService) |

## What it does

Apple says BlastDoor isolates, parses, transcodes and validates untrusted data, mainly to resist attacks that need no user action; it does not name this process, but the name, path and loaded BlastDoor framework point to the IDS part. It is an XPC service inside a private framework, with entitlements that include an embedded sandbox profile, a hardened heap and limits on image types.

**History.** Apple lists BlastDoor for Messages and IDS in macOS 11 and later; no source found says when this separate process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IDSBlastDoorService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IDSBlastDoorSupport.framework/Versions/A/XPCServices/IDSBlastDoorService.xpc/Contents/MacOS/IDSBlastDoorService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.58 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 19. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.coreaudio.LoadDecodersInProcess`, `com.apple.coregraphics.disableinmemoryfonts`, `com.apple.coregraphics.disablepdf`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.developer.web-browser-engine.restrict.notifyd`, `com.apple.imageio.allowabletypes`, `com.apple.pac.shared_region_id`, `com.apple.private.coremedia.allowabletypecategories`, `com.apple.private.darwin-notification.introspect`, `com.apple.private.disable-log-mach-ports`, `com.apple.private.pac.exception`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.enable-state-flags`, `com.apple.private.security.message-filter`, `com.apple.private.security.mutable-state-flags`, `com.apple.security.hardened-process.containment.ipc`, `com.apple.security.hardened-process.containment.vm.cow-defeatured`, `com.apple.security.script-restrictions`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [BlastDoor for Messages and IDS](https://support.apple.com/guide/security/secd3c881cee/web) (Apple Platform Security, 2024-05-07): Apple's short description, including how BlastDoor separates known and unknown senders in Messages.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IDSBlastDoorService

Seen it use too much CPU, or know what is missing here? [Open an issue about IDSBlastDoorService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IDSBlastDoorService%3A%20&process=IDSBlastDoorService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IDSBlastDoorService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/idsblastdoorservice.md)
