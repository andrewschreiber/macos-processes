---
name: "dbtelemetryd"
summary: "Probably a background daemon that gathers SQLite performance or usage data and passes it to Apple's analytics system."
summary_basis: inferred
path: "/usr/libexec/dbtelemetryd"
kind: daemon
launchd_labels: ["com.apple.libsqlite3.dbtelemetryd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dbtelemetryd

Probably a background daemon that gathers SQLite performance or usage data and passes it to Apple's analytics system.

macOS 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/dbtelemetryd)

## Is dbtelemetryd a virus?

The genuine dbtelemetryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dbtelemetryd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dbtelemetryd`.

## Can I disable dbtelemetryd?

**`launchctl disable`** (`com.apple.libsqlite3.dbtelemetryd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does dbtelemetryd do?

Its launchd job label places it under libsqlite3, and it links SignpostCollection and SignpostSupport, which suggests it reads performance markers from the system log, and CoreAnalytics and BackgroundSystemTasks, which suggests it reports summaries as scheduled background work. Apple has no man page for it and no public description was found, so this is inferred from its label and frameworks.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.libsqlite3.dbtelemetryd` (daemon): `/System/Library/LaunchDaemons/com.apple.libsqlite3.dbtelemetryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about dbtelemetryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dbtelemetryd%3A%20&process=dbtelemetryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dbtelemetryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
