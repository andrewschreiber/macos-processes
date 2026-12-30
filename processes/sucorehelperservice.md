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

macOS 27 · Macs and VMs · XPC service, runs as \_softwareupdate

[Web page with charts](https://usesour.com/docs/macos/sucorehelperservice)

## Is SUCoreHelperService a virus?

The genuine SUCoreHelperService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sucore.SUCoreHelperService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SoftwareUpdateCore.framework/Versions/A/XPCServices/SUCoreHelperService.xpc/Contents/MacOS/SUCoreHelperService`.

## What does SUCoreHelperService do?

It has no launchd job, so it probably starts on request from a process that uses SoftwareUpdateCore. Its entitlements (asset types, read access to stored OS eligibility data, an Apple Intelligence availability service) suggest that it looks up assets and feature eligibility, but no public source describing its exact task was found.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Software Update.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 7, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 7 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`

**Other**

- `com.apple.generativeexperiences.availabilityService`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.security.exception.mach-lookup.global-name`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about SUCoreHelperService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SUCoreHelperService%3A%20&process=SUCoreHelperService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SUCoreHelperService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
