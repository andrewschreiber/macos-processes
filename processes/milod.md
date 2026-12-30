---
name: "milod"
summary: "Provides Apple's MicroLocation services for the logged-in user. Apple's manual page does not explain MicroLocation or which features use it."
summary_basis: documented
path: "/usr/libexec/milod"
kind: agent
launchd_labels: ["com.apple.milod"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# milod

Provides Apple's MicroLocation services for the logged-in user. Apple's manual page does not explain MicroLocation or which features use it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about milod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22milod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=milod%3A%20&process=milod) |

## What it does

This launchd agent offers the service com.apple.milod.xpc.service, and its manual page says it has no configuration and should not be run manually. Its entitlements (Bluetooth, Wi-Fi details, Nearby Interaction, place inference, Core Routine locations of interest) suggest it uses nearby wireless signals to locate the Mac on a small scale, but Apple does not confirm this.

**History.** The manual page is dated October 31, 2024. User reports of backup errors on its files go back to at least macOS Sequoia 15.1.1, in December 2024.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.milod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/milod`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

**Normal or not?** Backup tools can report "operation not permitted" on milo.db, milo.db-wal or milo.db-shm. A restic maintainer says macOS itself returns this error, which alone does not show that milod is broken.

## What you can do

- If a third-party backup tool fails on milo.db files, try giving it Full Disk Access in System Settings \> Privacy & Security. A restic maintainer says this might help, but no user in that issue confirmed it. **Risk:** The tool can then read almost all of your data, including Mail and Messages, so it must be one you trust. ([reported](https://github.com/restic/restic/issues/5178))
- If Time Machine fails on milo.db files, find the com.apple.milod folder path in the backup log and exclude it with sudo tmutil addexclusion -p and the quoted path. Forum reports differ on whether this lasts. **Risk:** Time Machine no longer backs up milod's data, and the exclusion stops matching if the container folder's path changes. ([reported](https://forums.macrumors.com/threads/time-machine-error.2437741/page-8), not rechecked)
- If Time Machine warns that some files were unavailable, let the next backup run while the Mac is unlocked. One macOS 15.2 user said that backup then completed. **Risk:** No known risk to data. It is one user's observation, and the warning may return. ([reported](https://github.com/restic/restic/issues/5178))

## What it can reach

- **Entitlements:** 32. They show what it may do, not what it does.
- **Mach services:** `com.apple.milod.xpc.service`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.CompanionLink`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.TapToRadarKit.service-access`, `com.apple.bluetooth.system`, `com.apple.coreduetd.allow`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.microlocation.export-db`, `com.apple.locationd.milo_purge_data`, `com.apple.locationd.place_inference`, `com.apple.locationd.private_info`, `com.apple.locationd.slv_configurer`, `com.apple.locationd.spectator`, `com.apple.nearbyd.diagnostics`, `com.apple.nearbyd.xpc`, `com.apple.nearbyinteraction.background`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.corewifi`, `com.apple.private.corewifi-xpc`, `com.apple.private.corewifi.bssid`, `com.apple.private.corewifi.countrycode`, `com.apple.private.corewifi.internal`, `com.apple.private.nearbyinteraction.privileged`, `com.apple.private.security.daemon-container`, `com.apple.rapport.Client`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.wifi.manager-access`, `com.apple.wifi.priority.id`, `com.apple.wifi.priority.internal`

</details>

## Files

- `~/Library/Daemon Containers/<UUID>/Data/com.apple.milod/milo.db`: milod's database, which macOS can refuse to let other programs access. ([source](https://github.com/restic/restic/issues/5178))
- `~/Library/Daemon Containers/<UUID>/Data/com.apple.milod/milo.db-wal and milo.db-shm`: Companion files to the database, with the same backup errors. ([source](https://github.com/kopia/kopia/issues/4746))

## launchd jobs

- `com.apple.milod` (agent): `/System/Library/LaunchAgents/com.apple.milod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Backing up home folder on macOS Sequoia throws "operation not permitted" and "stale NFS file handle" errors](https://github.com/restic/restic/issues/5178) (GitHub (restic), 2024-12-14): Shows the exact errors, a maintainer's explanation, and a similar Time Machine report.
2. [Does this file exist for you? ("milod" service)](https://forums.macrumors.com/threads/does-this-file-exist-for-you-milod-service.2430197/) (MacRumors Forums): Users discuss an Arq backup failure on milod's file and milod's activity in Console.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss milod

Seen it use too much CPU, or know what is missing here? [Open an issue about milod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=milod%3A%20&process=milod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22milod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/milod.md)
