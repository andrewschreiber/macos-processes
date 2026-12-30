---
name: "SUCoreHelperService"
summary: "Probably a helper for Apple's software update code, an XPC service inside the private SoftwareUpdateCore framework."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/SoftwareUpdateCore.framework/Versions/A/XPCServices/SUCoreHelperService.xpc/Contents/MacOS/SUCoreHelperService"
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

# SUCoreHelperService

Probably a helper for Apple's software update code, an XPC service inside the private SoftwareUpdateCore framework.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_softwareupdate |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Software Update |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about SUCoreHelperService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SUCoreHelperService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SUCoreHelperService%3A%20&process=SUCoreHelperService) |

## What it does

It has no launchd job, so it probably starts on request from a process that uses SoftwareUpdateCore. Its entitlements (asset types, read access to stored OS eligibility data, an Apple Intelligence availability service) suggest that it looks up assets and feature eligibility, but no public source describing its exact task was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sucore.SUCoreHelperService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SoftwareUpdateCore.framework/Versions/A/XPCServices/SUCoreHelperService.xpc/Contents/MacOS/SUCoreHelperService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Other:** `com.apple.generativeexperiences.availabilityService`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.sandbox.profile:embedded`, `com.apple.security.exception.mach-lookup.global-name`, `platform-application`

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

## Discuss SUCoreHelperService

Seen it use too much CPU, or know what is missing here? [Open an issue about SUCoreHelperService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SUCoreHelperService%3A%20&process=SUCoreHelperService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SUCoreHelperService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sucorehelperservice.md)
