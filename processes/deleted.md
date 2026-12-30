---
name: "deleted"
summary: "Apple's cache management daemon tracks purgeable disk space and asks other services to clear caches when a volume runs low."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CacheDelete.framework/deleted"
kind: agent
launchd_labels: ["com.apple.cache_delete"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# deleted

Apple's cache management daemon tracks purgeable disk space and asks other services to clear caches when a volume runs low.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Purgeable space, Available space in Disk Utility, Time Machine local snapshots, App and system caches, macOS updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about deleted](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deleted%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deleted%3A%20&process=deleted) |

## What it does

It adds up how much registered services can give up, then tells selected ones to purge in rounds of rising urgency; Time Machine local snapshots were seen to go last in a macOS 13 test. A separate helper, deleted\_helper, does the privileged work.

**History.** Its man page is dated September 10, 2013.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.deleted"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CacheDelete.framework/deleted`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 2.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably automatic cache purging when a volume runs low, so the disk can fill up sooner. (inferred)
- Probably up-to-date purgeable and available space figures in Disk Utility and apps using the same source. ([inferred](https://eclecticlight.co/2023/04/27/where-does-macos-get-its-volume-free-space-figures-from/))

## Why it gets busy

- The file system reports low space. (documented)
- A large file copy needs more than the free space. ([reported](https://eclecticlight.co/2023/04/19/ventura-space-management-what-gets-purged-and-how/))
- A macOS update is being installed. Purging is frequent then, even with ample free space. ([reported](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/))
- After a safe mode login, it makes many passes through all its services, for 20 seconds or more in a macOS 13 test. ([reported](https://eclecticlight.co/2023/05/03/safe-mode-caches-and-cachedelete/))

**Normal or not?** Short bursts fit its job: about 0.3 seconds for the check after a normal login in a macOS 13 test, and a few seconds per purge round. Its log subsystem, com.apple.cache\_delete, shows what each service offered and how much was purged.

## What you can do

- If a copy fails although snapshots hold the space, delete that volume's Time Machine local snapshots in Disk Utility. **Risk:** Those restore points are lost. ([reported](https://eclecticlight.co/2026/08/27/why-can-purging-snapshots-fail/))
- To let macOS remove local snapshots, set Backup Frequency to Manually in System Settings \> General \> Time Machine \> Options, wait a few minutes, then restore your old setting. **Risk:** Automatic backups stop until turned on again, and local restore points are lost. ([documented](https://support.apple.com/en-us/102154))
- For developers: if the log shows CacheDeleteAppContainerCaches ending your background app, use SMAppService to make it a LaunchAgent that relaunches. **Risk:** The app is still terminated; the system can only relaunch it afterward. ([documented](https://developer.apple.com/forums/thread/780456))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 22, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.cache_delete`, `com.apple.cache_delete.public`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.itunesstored.private`, `com.apple.mkb.usersession.info`, `com.apple.mobile.keybagd.UserManager.logout`, `com.apple.multitasking.termination`, `com.apple.private.CacheDelete`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.MobileContainerManager.userManagedAssets`, `com.apple.private.apfs.set_purgeable_notification_threshold`, `com.apple.private.apfs.space-attribution`, `com.apple.private.biome.read-only`, `com.apple.private.coreservices.canmapbundleidtouuid`, `com.apple.private.ind.client`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.private.security.datavault.controller`, `com.apple.private.vfs.entitled-reserve-access`, `com.apple.security.enterprise-volume-access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.usermanagerd.persona.fetch`, `seatbelt-profiles`

</details>

## Files

- `/System/Library/CacheDelete`: Apple property lists defining the services it can ask to purge, on the sealed system volume and not modifiable. ([source](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/))

## launchd jobs

- `com.apple.cache_delete` (agent): `/System/Library/LaunchAgents/com.apple.cache_delete.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Caches and purging in macOS Tahoe](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/) (The Eclectic Light Company, 2026-09-02): Walks through a purge's log entries, with urgency levels and each service's figures.
2. [Why can purging snapshots fail?](https://eclecticlight.co/2026/08/27/why-can-purging-snapshots-fail/) (The Eclectic Light Company, 2026-08-27): Reproduces a failed copy on macOS 26 and shows why snapshot space was not freed.
3. [Unexpected Termination on macOS under Low Disk Space (CacheDeleteAppContainerCaches)](https://developer.apple.com/forums/thread/780456) (Apple Developer Forums, 2025-04): An Apple engineer discusses background apps ended during cache purging and suggests having the system relaunch them.
4. [Ventura space management: what gets purged and how?](https://eclecticlight.co/2023/04/19/ventura-space-management-what-gets-purged-and-how/) (The Eclectic Light Company, 2023-04-19): Shows the purge order in the log, from volume caches to snapshots.
5. [What space is purgeable, and how to purge it?](https://eclecticlight.co/2026/11/25/what-space-is-purgeable-and-how-to-purge-it/) (The Eclectic Light Company, 2026-11-25): Explains what counts as purgeable and how rounds work; the author found no direct way to start purging.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss deleted

Seen it use too much CPU, or know what is missing here? [Open an issue about deleted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deleted%3A%20&process=deleted) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deleted%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deleted.md)
