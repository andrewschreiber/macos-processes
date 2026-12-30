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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about dbtelemetryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dbtelemetryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dbtelemetryd%3A%20&process=dbtelemetryd) |

## What it does

Its launchd job label places it under libsqlite3, and it links SignpostCollection and SignpostSupport, which suggests it reads performance markers from the system log, and CoreAnalytics and BackgroundSystemTasks, which suggests it reports summaries as scheduled background work. Apple has no man page for it and no public description was found, so this is inferred from its label and frameworks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dbtelemetryd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dbtelemetryd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.libsqlite3.dbtelemetryd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.libsqlite3.dbtelemetryd` (daemon): `/System/Library/LaunchDaemons/com.apple.libsqlite3.dbtelemetryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss dbtelemetryd

Seen it use too much CPU, or know what is missing here? [Open an issue about dbtelemetryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dbtelemetryd%3A%20&process=dbtelemetryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dbtelemetryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dbtelemetryd.md)
