---
name: "cloudtelemetryd"
summary: "Apple's Cloud Telemetry Daemon, which handles system-wide telemetry events in the background."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CloudTelemetry.framework/Support/cloudtelemetryd"
kind: daemon
launchd_labels: ["com.apple.cloudtelemetryd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cloudtelemetryd

Apple's Cloud Telemetry Daemon, which handles system-wide telemetry events in the background.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about cloudtelemetryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cloudtelemetryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cloudtelemetryd%3A%20&process=cloudtelemetryd) |

## What it does

launchd runs it as root, with the Mach service com.apple.cloudtelemetryd; its man page lists no configuration options, says users should not run it manually, and does not say which events it handles. Its entitlements and linked frameworks suggest that it schedules background work and reads analytics settings.

**History.** The macOS 27.3 man page is dated February 20, 2023. A comparison of iOS 27.2 builds shows a cloudtelemetryd binary there too.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cloudtelemetryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudTelemetry.framework/Support/cloudtelemetryd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.26 s in the first hour after startup |
| Wakeups, idle desktop | 59 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.4 to 2.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.cloudtelemetryd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.cloudtelemetryd`.
- **Network:** It has the outgoing network entitlement and links Apple's Network framework. It probably uploads telemetry to Apple, but its destinations are not documented.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.cloudtelemetrylocalbackend`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.security.signal-exempt`

</details>

## launchd jobs

- `com.apple.cloudtelemetryd` (daemon): `/System/Library/LaunchDaemons/com.apple.cloudtelemetryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [cloudtelemetryd.md, iOS 27.2 24B5110a vs 24B115](https://github.com/blacktop/ipsw-diffs/blob/main/iOS/27_2_24B5110a_vs_27_2_24B115/MACHOS/filesystem/System/Library/PrivateFrameworks/CloudTelemetry.framework/Support/cloudtelemetryd.md) (GitHub (blacktop/ipsw-diffs)): Shows small, unexplained binary changes to the iOS copy between two 27.2 builds.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss cloudtelemetryd

Seen it use too much CPU, or know what is missing here? [Open an issue about cloudtelemetryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cloudtelemetryd%3A%20&process=cloudtelemetryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cloudtelemetryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cloudtelemetryd.md)
