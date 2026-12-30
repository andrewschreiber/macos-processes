---
name: "signpost_reporter"
summary: "Periodically gathers timing data that software marks with Apple's os_signpost interface and reports it to Apple as telemetry."
summary_basis: documented
path: "/usr/libexec/signpost_reporter"
kind: daemon
launchd_labels: ["com.apple.signpost.signpost_reporter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# signpost\_reporter

Periodically gathers timing data that software marks with Apple's os\_signpost interface and reports it to Apple as telemetry.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/signpost_reporter)

## Why is signpost\_reporter using so much CPU?

- Reading and processing signpost events from the system log, as shown in a 2019 CPU usage report from an iPhone with iOS 12.3.1, not a Mac. ([gist.github.com](https://gist.github.com/VenkateshPS/301aae7bbf330c435b6e3d9ceeb0253d), reported)

## Is signpost\_reporter a virus?

The genuine signpost\_reporter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.signpost_reporter"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/signpost_reporter`.

## Can I disable signpost\_reporter?

- Probably only the periodic signpost telemetry to Apple; no source found describes other effects. ([manp.gs](https://manp.gs/mac/8/signpost_reporter), inferred)

## What does signpost\_reporter do?

launchd runs it as root, with no Mach services listed in its job; its man page says not to invoke it directly. It holds a private logging entitlement and links Apple's SignpostCollection, SignpostSupport and CoreAnalytics frameworks.

**Starts.** On demand.

**History.** Its man page is dated April 10, 2017. No source found states which macOS version first included it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Network:** The man page names no servers and does not say whether this process connects itself or hands the telemetry to another service.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.logging.diagnostic`

</details>

## launchd jobs

- `com.apple.signpost.signpost_reporter` (daemon): `/System/Library/LaunchDaemons/com.apple.signpost.signpost_reporter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [signpost\_reporter CPU usage report (iPhone OS 12.3.1)](https://gist.github.com/VenkateshPS/301aae7bbf330c435b6e3d9ceeb0253d) (gist.github.com, 2019-06-28): Stack samples from an iPhone, not a Mac, show it reading log events and processing signposts.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about signpost\_reporter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=signpost_reporter%3A%20&process=signpost_reporter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22signpost_reporter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
