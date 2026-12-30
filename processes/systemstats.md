---
name: "systemstats"
summary: "Command-line tool and background daemon that collects and summarizes system power usage statistics."
summary_basis: documented
path: "/usr/sbin/systemstats"
kind: daemon
launchd_labels: ["com.apple.systemstats.analysis","com.apple.systemstats.daily"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemstats

Command-line tool and background daemon that collects and summarizes system power usage statistics.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/systemstats)

## Why is systemstats using so much CPU?

- Some users saw its memory use keep growing on macOS 12.3 and later, one still on 13.1; the cause was not confirmed. ([discussions.apple.com](https://web.archive.org/web/20261116220907/https://discussions.apple.com/thread/253874549), reported, not rechecked)
- A 2014 article says viewing energy usage in the battery menu starts it on MacBooks, and describes constant high CPU use with no clear reason. ([osxdaily.com](https://osxdaily.com/2014/02/27/systemstats-cpu-use-slow-mac-os-x/), reported)

## What you can do

- Quit it in Activity Monitor, or run: sudo killall systemstats **Risk:** The problem can return; one user on OS X 10.9.2 said killing it periodically was the only workaround. ([osxdaily.com](https://osxdaily.com/2014/02/27/systemstats-cpu-use-slow-mac-os-x/), reported)
- Run systemstats --list-files to count its database files. Some users with runaway memory use then removed old files from /private/var/db/systemstats. **Risk:** Deletes recorded usage history, which may matter in an investigation; back up first. One user got only about 24 hours of normal behavior. ([discussions.apple.com](https://web.archive.org/web/20261116220907/https://discussions.apple.com/thread/253874549), reported, not rechecked)

## Is systemstats a virus?

The genuine systemstats is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemstats"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/systemstats`.

## Can I disable systemstats?

- New power and usage statistics would probably not be recorded, leaving the systemstats command less to report. (inferred)

**`launchctl disable`** (`com.apple.systemstats.analysis`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed only some of its launchd jobs, in a group of 140. The image, a VM without a display, booted, stayed up and passed our checks. We did not test removing it alone or in full.

## What does systemstats do?

Two launchd daemons run it as root: an analysis job that starts at load and is kept alive, and a daily job. A forensic tool's documentation says the data under /var/db/systemstats can include process execution activity and resource usage.

**Starts.** Kept running by launchd, on a schedule.

**Connected with.** Activity Monitor Energy tab, Battery menu energy usage.

**History.** The man page is dated November 5, 2012. Users reported high CPU use by this process on OS X 10.9 in 2014.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.6 MB in 2 copies |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.38 s in the first hour after startup |
| Wakeups, idle desktop | 74 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5 to 5.2 MB in up to 2 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.
- **Mach services:** `com.apple.systemstats.analysis`.

<details><summary>All 8 entitlements</summary>

**Other**

- `com.apple.bluetooth.system`
- `com.apple.ibridge.control`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.ioaccelmemoryinfo`
- `com.apple.private.logging.stream`
- `com.apple.private.xpc.launchd.event-monitor`
- `com.apple.sysmond.client`
- `com.apple.wifi.events`

</details>

## Files

- `/private/var/db/systemstats`: Binary .stats files containing Protobuf data; sample names include a UUID and a category such as coalitions. ([source](https://puffycid.github.io/artemis-api/docs/Artifacts/macOS%20Artifacts/systemstats))

## launchd jobs

- `com.apple.systemstats.analysis` (daemon): `/System/Library/LaunchDaemons/com.apple.systemstats.analysis.plist`
- `com.apple.systemstats.daily` (daemon): `/System/Library/LaunchDaemons/com.apple.systemstats.daily.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [System Stats \| Artemis](https://puffycid.github.io/artemis-api/docs/Artifacts/macOS%20Artifacts/systemstats) (puffycid.github.io, 2026-12-21): Shows sample records parsed from the stats files and explains parsing limits.
2. [systemstats memory leak since Monterey 12.3](https://web.archive.org/web/20261116220907/https://discussions.apple.com/thread/253874549) (discussions.apple.com, archived copy): Several users compare memory growth across Macs and macOS versions, and how long workarounds lasted.
3. [Resolving systemstats CPU Usage Issues Causing Sluggishness in OS X](https://osxdaily.com/2014/02/27/systemstats-cpu-use-slow-mac-os-x/) (osxdaily.com, 2014-02-27): Covers the old high CPU problem, with varying triggers and results in comments, and advises against unloading the daemons.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about systemstats](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemstats%3A%20&process=systemstats) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemstats%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
