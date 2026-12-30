---
name: "com.apple.AppStoreDaemon.StorePrivilegedODRService"
summary: "Undocumented by Apple; probably an App Store helper for On-Demand Resources, extra app content that Apple hosts separately from the app."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Versions/A/XPCServices/com.apple.AppStoreDaemon.StorePrivilegedODRService.xpc/Contents/MacOS/com.apple.AppStoreDaemon.StorePrivilegedODRService"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.AppStoreDaemon.StorePrivilegedODRService

Undocumented by Apple; probably an App Store helper for On-Demand Resources, extra app content that Apple hosts separately from the app.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | App Store |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.AppStoreDaemon.StorePrivilegedODRService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AppStoreDaemon.StorePrivilegedODRService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AppStoreDaemon.StorePrivilegedODRService%3A%20&process=com.apple.AppStoreDaemon.StorePrivilegedODRService) |

## What it does

It is an XPC service inside Apple's private AppStoreDaemon framework, and no launchd job for it was found. Reading ODR in its name as On-Demand Resources is an inference, and so is the idea that it does work needing higher privileges. Apple's App Store Connect help says macOS does not support On-Demand Resources, so what it does on a Mac is unclear. Its listed entitlements only turn on hardened process protections and do not show its task.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppStoreDaemon.StorePrivilegedODRService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppStoreDaemon.framework/Versions/A/XPCServices/com.apple.AppStoreDaemon.StorePrivilegedODRService.xpc/Contents/MacOS/com.apple.AppStoreDaemon.StorePrivilegedODRService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.enforce-checked-pointer-arithmetic-overflow`, `com.apple.security.hardened-process.dyld-ro`, `com.apple.security.hardened-process.enhanced-security-version-string`, `com.apple.security.hardened-process.hardened-heap`, `com.apple.security.hardened-process.platform-restrictions`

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

## Discuss com.apple.AppStoreDaemon.StorePrivilegedODRService

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.AppStoreDaemon.StorePrivilegedODRService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AppStoreDaemon.StorePrivilegedODRService%3A%20&process=com.apple.AppStoreDaemon.StorePrivilegedODRService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AppStoreDaemon.StorePrivilegedODRService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.appstoredaemon.storeprivilegedodrservice.md)
