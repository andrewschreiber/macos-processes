---
name: "metrickitd"
summary: "Processes app performance metrics and hands them to apps through Apple's MetricKit framework."
summary_basis: documented
path: "/usr/libexec/metrickitd"
kind: agent
launchd_labels: ["com.apple.metrickitd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# metrickitd

Processes app performance metrics and hands them to apps through Apple's MetricKit framework.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/metrickitd)

## Why it gets busy

- A maintenance-priority background activity in its launchd job, which requires the screen to be asleep and allows battery power. ([developer.apple.com](https://developer.apple.com/forums/thread/821002), documented)
- Delivery of metric reports, at most once per day for each app, covering the previous 24 hours. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/metrickit.json), documented)
- Relaunch of a MetricKit app after a crash, which promptly delivers the diagnostic report. ([developer.apple.com](https://developer.apple.com/forums/thread/821002), documented)

**Normal or not?** For developers: a gap in metric reports is not proof of a fault, as an Apple engineer describes the background activity behind delivery as best effort.

## What you can do

- For developers whose app gets no reports: crash a test build, then relaunch it. A diagnostic report should arrive promptly if the basic setup works. **Risk:** Loses unsaved data in the test app; does not prove daily metric reports will arrive. ([developer.apple.com](https://developer.apple.com/forums/thread/821002), documented)

## Is metrickitd a virus?

The genuine metrickitd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.metrickitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/metrickitd`.

## Can I disable metrickitd?

- Apps using MetricKit would probably stop receiving metric and diagnostic reports. (inferred)

## What does metrickitd do?

MetricKit gives developers on-device diagnostics, plus power and performance metrics, for their own apps. An Apple engineer says it collects values from low-level subsystems and turns them into something coherent. Despite the name, metrickitd is a launchd agent. It runs as the logged-in user, so only programs in a login session can reach it.

**Starts.** On demand.

**Connected with.** Third-party apps that use MetricKit, App crash and hang diagnostics for developers, App power and performance reports for developers.

**History.** The man page is dated October 29, 2018. Apple lists MetricKit for macOS 12 and later, but Sentry's documentation says macOS delivers metric payloads only from macOS 26, to apps built with Xcode 26 or later.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.metrickit.xpc`, `com.apple.metrickitsource.xpc`.

<details><summary>All 7 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.kernel.global-proc-info`

**Other**

- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.security.daemon-container`
- `com.apple.security.system-container`
- `platform-application`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.metrickitd` (agent): `/System/Library/LaunchAgents/com.apple.metrickitd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Need MetricKit Implementation details for MacOS background Application](https://developer.apple.com/forums/thread/821002) (Apple Developer Forums, 2026-03): An Apple engineer shows the launchd job and explains why system extensions cannot use MetricKit.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about metrickitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=metrickitd%3A%20&process=metrickitd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22metrickitd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
