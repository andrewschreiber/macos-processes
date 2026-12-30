---
name: "rtcreportingd"
summary: "Collects diagnostics and usage telemetry for users who opted in to reporting."
summary_basis: documented
path: "/usr/libexec/rtcreportingd"
kind: daemon
launchd_labels: ["com.apple.rtcreportingd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rtcreportingd

Collects diagnostics and usage telemetry for users who opted in to reporting.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/rtcreportingd)

## Why is rtcreportingd using so much CPU?

- On one Mac, rtcreportingd and fileproviderd each used almost 100% CPU while RTCReporting logs grew. Both the CPU use and the growth stopped when Dropbox was turned off. ([mjtsai.com](https://mjtsai.com/blog/2026/08/21/huge-rtcreporting-logs-and-dropbox/), reported)
- A user on macOS 15.3.1 reported noticeable CPU use and an RTCReporting file that grew past 60 GB and came back after deletion and a reboot. ([discussions.apple.com](https://web.archive.org/web/20261119130417/https://discussions.apple.com/thread/256060273), reported, not rechecked)

**Normal or not?** No Apple guidance was found. Reported problem cases showed constant high CPU use and RTCReporting logs that reached tens of gigabytes and grew back after deletion.

## What you can do

- If fileproviderd is also busy, quit your cloud sync app (Dropbox in the one detailed report) and check whether the CPU use and log growth stop. **Risk:** Files do not sync while the app is closed. Let pending uploads finish first. ([mjtsai.com](https://mjtsai.com/blog/2026/08/21/huge-rtcreporting-logs-and-dropbox/), reported)
- Stop the trigger, then use a disk usage tool that runs as root to find large RTCReporting logs in /private/var/root/Library/Logs, and delete only those. **Risk:** Mistakes as root can delete system data. Old logs are lost, can grow back, and some tools only move them to root's trash. ([mjtsai.com](https://mjtsai.com/blog/2026/08/21/huge-rtcreporting-logs-and-dropbox/), reported)

## Is rtcreportingd a virus?

The genuine rtcreportingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.rtcreportingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/rtcreportingd`.

## Can I disable rtcreportingd?

- Probably only diagnostics and usage telemetry collection. No source describes other effects. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This turns off sharing with Apple, but no source confirms that it stops this daemon.

**`launchctl disable`** (`com.apple.rtcreportingd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does rtcreportingd do?

launchd runs this Apple daemon as root. Its man page says it has no configuration options, should not be run manually, and does not say which apps or features send it data.

**Starts.** On demand.

**Connected with.** Analytics & Improvements settings.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.15 s in the first hour after startup |
| Wakeups, idle desktop | 59 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.7 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 5, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.rtcreportingd`.
- **Network:** Apple does not document its connections, and the man page mentions only local collection. One user reported daily connections to IP addresses in China on a new Mac mini, with no confirmed explanation.

<details><summary>All 5 entitlements</summary>

**Network and iCloud**

- `com.apple.networkd.configure_connection_pool`
- `com.apple.private.network.socket-delegate`

**Other**

- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.RTCLocalBackend.client`
- `com.apple.private.nsurlsession.impersonate`

</details>

## Files

- `/private/var/root/Library/Logs`: One report found about 74 GB of logs here, mostly from RTCReporting. Only root can see the folder's contents. ([source](https://mjtsai.com/blog/2026/08/21/huge-rtcreporting-logs-and-dropbox/))

## Management profile keys

- `allowDiagnosticSubmission`: In the com.apple.applicationaccess payload, false stops automatic submission of diagnostic reports to Apple. Apple's entry does not name rtcreportingd. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.rtcreportingd` (daemon): `/System/Library/LaunchDaemons/com.apple.rtcreportingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Huge RTCReporting Logs and Dropbox](https://mjtsai.com/blog/2026/08/21/huge-rtcreporting-logs-and-dropbox/) (Michael Tsai - Blog, 2026-08-21): Follows one case from a full disk to the sync app behind it, with reader comments.
2. [RTCReporting file growing uncontrollably and consuming disk space and CPU](https://web.archive.org/web/20261119130417/https://discussions.apple.com/thread/256060273) (Apple Community, archived copy): Reports the same log growth on macOS 15.3.1, with no fix found.
3. [rtcreportingd connecting to non-apple servers (chinese ip addresses)](https://web.archive.org/web/20261119104519/https://discussions.apple.com/thread/256094145) (Apple Community, archived copy): Lists IP addresses one user saw, to compare with your own network logs.

## What is missing

Do you know more, or did you see it misbehave? [Open an issue about rtcreportingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rtcreportingd%3A%20&process=rtcreportingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rtcreportingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
