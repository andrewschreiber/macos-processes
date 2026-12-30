---
name: "backupd"
summary: "Time Machine's backup daemon, which creates backups and manages the backup history."
summary_basis: documented
path: "/System/Library/CoreServices/TimeMachine/backupd"
kind: daemon
launchd_labels: ["com.apple.backupd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# backupd

Time Machine's backup daemon, which creates backups and manages the backup history.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Time Machine, System Settings \> General \> Time Machine, Time Machine local snapshots, Backups to a network drive or NAS |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14 at `/System/Library/CoreServices/backupd.bundle/Contents/Resources/backupd` |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about backupd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backupd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backupd%3A%20&process=backupd) |

## What it does

It runs as root from a launchd daemon job, with entitlements for APFS snapshots, the protected Time Machine storage class and SMB Time Machine control. Apple's man page says it has no configuration aside from exclusions and that users should not run it manually.

**History.** Time Machine arrived with Mac OS X 10.5 Leopard on October 26, 2007. macOS 11 Big Sur added backups to APFS storage, and macOS 14 Sonoma less frequent schedules. macOS 27 removed AFP, ending backups to Time Capsules with Apple's original software.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.backupd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TimeMachine/backupd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.48 s in the first hour after startup |
| Wakeups, idle desktop | 7 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.backupd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Backups are not created, and the backup history is not managed. (documented)
- Hourly local snapshots probably stop too, so recent file versions could not be restored without the backup disk. (inferred)

**Supported way to turn it off.** System Settings \> General \> Time Machine \> Options \> Backup Frequency \> Manually. This stops automatic backups. The process can still run briefly.

## Why it gets busy

- The first backup copies much more data than later ones, which include only changed files. ([documented](https://support.apple.com/en-us/104984))
- Antivirus scans of the backup disk can make backups very slow. ([documented](https://support.apple.com/guide/mac-help/mh15140/mac))
- Folders with very many small files, such as Xcode, slow copying sharply, as reported on older macOS versions. ([reported](https://eclecticlight.co/2022/01/09/last-week-on-my-mac-has-time-machine-slowed/))
- Before a backup, it writes test files to the backup volume to measure disk speed, as observed on macOS 12. ([reported](https://eclecticlight.co/2022/02/28/does-removing-i-o-throttling-make-backups-faster/))

**Normal or not?** Expect bursts of activity at the chosen backup interval. Apple says Time Machine slows itself when the Mac is busy, hot or low on battery, so a slow backup is not always a fault. With Time Machine off, it still runs briefly and logs that the scheduled backup was skipped because automatic backups are disabled.

## What you can do

- Exclude Xcode and other folders with very many small files from backups. **Risk:** Excluded items cannot be restored from the backup disk. ([reported](https://eclecticlight.co/2022/01/09/last-week-on-my-mac-has-time-machine-slowed/))
- Exclude the backup disk from your antivirus software's automatic scans. **Risk:** Files on the backup disk are no longer scanned automatically. ([documented](https://support.apple.com/guide/mac-help/mh15140/mac))
- Choose a longer interval in System Settings \> General \> Time Machine \> Options \> Backup Frequency. **Risk:** More recent work can be lost if the disk fails. ([documented](https://support.apple.com/guide/mac-help/mh14037/mac))
- If network backups fail with error 80 on macOS 26.4, update macOS. Reports say the 26.5 beta fixed it. **Risk:** Fix reported by the press; we found no Apple confirmation. ([reported](https://www.cultofmac.com/news/macos-tahoe-26-4-breaks-time-machine-network-backups))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 12, among them private user data (1), protected system storage (2), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.backupd`, `com.apple.backupd-status`, `com.apple.backupd.sandbox.xpc`.
- **Network:** It connects to the server or NAS chosen as a network backup destination. On macOS 27 it uses SMB only, because AFP support was removed.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.TimeMachine.heritable`, `com.apple.rootless.datavault.controller`

**Credentials and keys:** `com.apple.keystore.lockassertion.time_machine`

**Other:** `com.apple.netauth.user.auth`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.diskarbitrationd.disk_set_adoption`, `com.apple.private.smb.timemachine-control`, `com.apple.private.vfs.snapshot`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.enhanced-security-version`

</details>

## Files

- `/System/Library/LaunchDaemons/com.apple.backupd-helper.plist`: Launch job for backupd-helper, on the Signed System Volume, so it cannot be edited. ([source](https://eclecticlight.co/2026/01/21/can-you-slim-macos-down/))

## Management profile keys

- `com.apple.MCX.TimeMachine: AutoBackup`: If true (the default), backs up automatically at regular intervals. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))
- `com.apple.MCX.TimeMachine: BackupDestURL`: Required. Sets the backup destination URL. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))
- `com.apple.MCX.TimeMachine: SkipPaths`: Lists startup volume paths to exclude from backups. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.MCX.TimeMachine.yaml))

## launchd jobs

- `com.apple.backupd` (daemon): `/System/Library/LaunchDaemons/com.apple.backupd.plist`

## Security history

- [CVE-2021-1839](https://support.apple.com/103127), fixed in macOS Catalina, Security Update 2021-002: A local attacker may be able to elevate their privileges. Apple names the component Time Machine, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Time Machine backup fails with Authentication Error 80 on TBS-h574TX](https://community.qnap.com/t/time-machine-backup-fails-with-authentication-error-80-on-tbs-h574tx/5613) (QNAP Community, 2026-03-20): Log analysis of the macOS 26.4 network backup failure, with one user's detailed repair.
2. [Can you slim macOS down?](https://eclecticlight.co/2026/01/21/can-you-slim-macos-down/) (The Eclectic Light Company, 2026-01-21): Log entries showing why backupd still runs when Time Machine is off.
3. [Why Time Machine backups can be interminably slow](https://eclecticlight.co/2022/01/20/why-time-machine-backups-can-be-interminably-slow/) (The Eclectic Light Company, 2022-01-20): Measures how disk throttling and efficiency cores limit backup speed on M1 Macs.
4. [How does Time Machine make a backup?](https://eclecticlight.co/2023/03/01/how-does-time-machine-make-a-backup/) (The Eclectic Light Company, 2023-03-01): Each phase of a backup to local storage in macOS Ventura 13.2.1.
5. [Does removing I/O throttling make backups faster?](https://eclecticlight.co/2022/02/28/does-removing-i-o-throttling-make-backups-faster/) (The Eclectic Light Company, 2022-02-28): Compares backup speeds with throttling on and off, and warns that the change affects all processes.

## Discuss backupd

Seen it use too much CPU, or know what is missing here? [Open an issue about backupd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backupd%3A%20&process=backupd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backupd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/backupd.md)
