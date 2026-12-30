---
name: "backupd-helper"
summary: "Schedules Time Machine backups and starts them when appropriate."
summary_basis: documented
path: "/System/Library/CoreServices/TimeMachine/backupd-helper"
kind: daemon
launchd_labels: ["com.apple.backupd-helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# backupd-helper

Schedules Time Machine backups and starts them when appropriate.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Time Machine, System Settings \> General \> Time Machine |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14 at `/System/Library/CoreServices/backupd.bundle/Contents/Resources/backupd-helper` |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about backupd-helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backupd-helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backupd-helper%3A%20&process=backupd-helper) |

## What it does

A launchd daemon running as root, it leaves the copying to backupd; in macOS 26.5.2 logs, it read the backup settings after a backup and set the timing of com.apple.backupd-auto to match. It also registers a service named com.apple.TMCacheDelete and links the CacheDelete framework, so it probably helps free space used by Time Machine.

**History.** It was already in macOS 10.12 Sierra. Its launchd job set a backup interval of 3600 seconds before macOS 14 Sonoma, and since then defaults to 1800 seconds, adjusted to the user's setting.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.backupd-helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TimeMachine/backupd-helper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 3 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.backupd-helper`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Automatic Time Machine backups would probably not start on schedule. (inferred)

**Supported way to turn it off.** System Settings \> General \> Time Machine \> Options \> Backup Frequency: choose manual backups. The process can still be present.

## Why it gets busy

- A Time Machine backup is running. One article says CPU and memory load then rises for both backupd and backupd-helper. ([reported](https://www.sir-apfelot.de/en/?p=58095))
- Low-priority throttling was turned off with the sysctl debug.lowpri\_throttle\_enabled to speed up backups, so background processes can use noticeably more CPU and memory. ([reported](https://www.sir-apfelot.de/en/?p=58095))

**Normal or not?** It is normal to see it when Time Machine is not set up. With Time Machine off, a 2026 test found it and backupd using a little CPU and about 5 MB of memory together.

## What you can do

- If automatic backups stop, use the DAS Scheduling button in the app Mints to check whether the log shows com.apple.backupd-auto being scheduled and run. **Risk:** Low: only reads the log, but needs a third-party app. ([reported](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/))
- Run a manual backup, then restart the Mac. Do not kill the scheduling services. **Risk:** A manual backup is only a stopgap. The source says a restart is normally the best remedy, and killing related services usually makes matters worse. ([reported](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/))
- If you turned off low-priority throttling, turn it back on: sudo sysctl debug.lowpri\_throttle\_enabled=1 **Risk:** Slower backups; affects all low-priority work. ([reported](https://www.sir-apfelot.de/en/?p=58095))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 3, among them private user data (1), protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.TMCacheDelete`, `com.apple.backupd-helper.status`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.TimeMachine`

**Other:** `com.apple.developer.vfs.snapshot`

</details>

## Management profile keys

- `com.apple.MCX.TimeMachine: AutoBackup`: If true (the default), Time Machine backs up automatically at regular intervals. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))
- `com.apple.MCX.TimeMachine: BackupDestURL`: Sets the backup destination URL (required). ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))
- `com.apple.MCX.TimeMachine: MobileBackups`: If true (the default), the Mac creates local backup snapshots when not connected to the network. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))

## launchd jobs

- `com.apple.backupd-helper` (daemon): `/System/Library/LaunchDaemons/com.apple.backupd-helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How DAS starts up and loads 700 background activities](https://eclecticlight.co/2026/07/20/how-das-starts-up-and-loads-700-background-activities/) (eclecticlight.co, 2026-07-20): Shows log entries where the backup interval is reset to the user's setting.
2. [Can you slim macOS down?](https://eclecticlight.co/2026/01/21/can-you-slim-macos-down/) (eclecticlight.co, 2026-01-21): Explains why the process stays with Time Machine off and why its launchd job cannot be edited.
3. [Fix background activities that don't run](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/) (eclecticlight.co, 2026-07-16): Shows how to diagnose scheduled activities that stop, using Time Machine as the example.
4. [What happens when background scheduling fails](https://eclecticlight.co/2020/10/17/what-happens-when-background-scheduling-fails/) (eclecticlight.co, 2020-10-17): Shows the helper's log message for a skipped backup and an old Sierra scheduling bug.
5. [Time Machine in Sonoma: Automatic backups](https://eclecticlight.co/2023/11/02/time-machine-in-sonoma-automatic-backups/) (eclecticlight.co, 2023-11-02): Follows a full automatic backup in the log, from trigger to cleanup.

## Not known yet

- What it connects to
- Its files on disk

## Discuss backupd-helper

Seen it use too much CPU, or know what is missing here? [Open an issue about backupd-helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backupd-helper%3A%20&process=backupd-helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backupd-helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/backupd-helper.md)
