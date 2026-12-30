---
name: "PerfPowerTelemetryClientRegistrationService"
summary: "Probably registers apps and system components as clients of Apple's performance and power telemetry; Apple has published no description."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/PowerLog.framework/Versions/A/XPCServices/PerfPowerTelemetryClientRegistrationService.xpc/Contents/MacOS/PerfPowerTelemetryClientRegistrationService"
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

# PerfPowerTelemetryClientRegistrationService

Probably registers apps and system components as clients of Apple's performance and power telemetry; Apple has published no description.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about PerfPowerTelemetryClientRegistrationService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PerfPowerTelemetryClientRegistrationService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PerfPowerTelemetryClientRegistrationService%3A%20&process=PerfPowerTelemetryClientRegistrationService) |

## What it does

This XPC service in Apple's private PowerLog framework links the private PerfPowerServicesMetadata framework and has an entitlement for system group containers, storage that system processes can share. No launchd job was found, so it probably starts when another process connects to it, as XPC services inside a framework normally do.

**History.** A macOS 13.6 user's log on the Obsidian forum names it in September 2023, and it is present in macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PerfPowerTelemetryClientRegistrationService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/PowerLog.framework/Versions/A/XPCServices/PerfPowerTelemetryClientRegistrationService.xpc/Contents/MacOS/PerfPowerTelemetryClientRegistrationService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 3.3 to 3.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.security.system-groups`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [PerfPowerTelemetryClientRegistrationService is missing from my system](https://developer.apple.com/forums/thread/757239) (Apple Developer Forums): A user reports it missing after upgrading to macOS 15 and iOS 18; we saw no answer.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss PerfPowerTelemetryClientRegistrationService

Seen it use too much CPU, or know what is missing here? [Open an issue about PerfPowerTelemetryClientRegistrationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PerfPowerTelemetryClientRegistrationService%3A%20&process=PerfPowerTelemetryClientRegistrationService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PerfPowerTelemetryClientRegistrationService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/perfpowertelemetryclientregistrationservice.md)
