---
name: "replicatord"
summary: "Syncs data for remote widgets, such as iPhone widgets on a Mac, and supplies remote device data to iPhone Mirroring."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ReplicatorCore.framework/Support/replicatord"
kind: agent
launchd_labels: ["com.apple.replicatord"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# replicatord

Syncs data for remote widgets, such as iPhone widgets on a Mac, and supplies remote device data to iPhone Mirroring.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | iPhone widgets on the Mac, iPhone Mirroring, System Settings \> Desktop & Dock \> Widgets |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about replicatord](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22replicatord%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=replicatord%3A%20&process=replicatord) |

## What it does

It runs as a per-user agent and backs the ReplicatorServices framework, which one user's logs show iPhone Mirroring asking for the paired iPhone before it connects.

**History.** The man page is dated September 23, 2024. An Apple Community thread asks about the process in macOS Sequoia 15.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.replicatord"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ReplicatorCore.framework/Support/replicatord`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 6 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- iPhone Mirroring can fail with "Timed Out", which one user traced to a stuck replicatord not answering the request for the paired iPhone. ([reported](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911))
- iPhone widgets on the Mac would probably stop updating. (inferred)

**Supported way to turn it off.** System Settings \> Desktop & Dock \> Widgets \> Use iPhone widgets. This does not cover iPhone Mirroring.

## Why it gets busy

- A corrupt local database. On macOS 27.0.1, one user saw it stay near 100% CPU after login, with "Vacuuming" as its last log line; an integrity check on a database copy found errors. ([reported](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911))
- Xcode simulators can add extra copies. One author saw two, from iOS 27.0 and 27.1 simulator runtimes. ([reported](https://www.ribbonmac.com/guides/replicatord-mac))

**Normal or not?** One author measured only seconds of processor time per day on macOS 27.0.1 and says error lines in its log also appear on a healthy Mac. In the one detailed problem report, CPU use stayed high from login.

## What you can do

- If you do not use iPhone widgets on the Mac, turn off "Use iPhone widgets" in System Settings \> Desktop & Dock \> Widgets. **Risk:** Removes iPhone widgets from the Mac; not confirmed to cure high CPU use from a damaged database. ([inferred](https://support.apple.com/108996))
- Check for database damage first. Copy replicatord.sql with its -wal and -shm files, then run a SQLite integrity check on the copy, never on the live file. **Risk:** The copy may hold private device and widget data. ([reported](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911))
- If the copy is corrupt, one user moved the replicatord folder inside its group container aside, not deleted, and ended the process so that it built a new database. CPU use fell and iPhone Mirroring got past the timeout. **Risk:** Cached iPhone widget and notification data is lost and must sync again. This is one user's workaround, not an Apple procedure. Another guide advises against it and suggests contacting Apple Support. ([reported](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911))

## What it can reach

- **Entitlements:** 82, among them protected system storage (2), kernel and hardware (2), Network and iCloud (26). They show what it may do, not what it does.
- **Mach services:** `com.apple.StatusKit.local.client-com.apple.replicatord`, `com.apple.private.alloy.widgets-idswake`, `com.apple.replicatorservices`.
- **Network:** Its entitlements cover outgoing connections and Apple's IDS messaging and push services. One author saw a UDP socket and local IPv6 traffic to an iPhone over awdl0, Apple's direct device-to-device wireless interface.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.replicatord`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware:** `com.apple.private.skywalk.register-kernel-pipe`, `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `Outgoing Network Connections`, `aps-connection-initiate`, `com.apple.developer.networking.custom-protocol`, `com.apple.networkd.allow_bootstrap_cellular_service_request`, `com.apple.networkd.cellular_blocked.notify`, `com.apple.networkd.configure_connection_pool`, `com.apple.networkd.disable_opportunistic`, `com.apple.networkd.fetch_details`, `com.apple.networkd.join_connection_pool`, `com.apple.networkd.modify_settings`, `com.apple.networkd.override_satisfied`, `com.apple.networkd.persistent_interface`, `com.apple.networkd.set_account_identifier`, `com.apple.networkd.set_persistent`, `com.apple.networkd_privileged`, `com.apple.networkrelay.companionNetworkDescription`, `com.apple.private.dark-wake-network-reachability`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.sub-services`, `com.apple.private.network.socket-delegate`, `com.apple.private.network.statistics`, `com.apple.private.networkextension.configuration`, `com.apple.security.network.client`, `com.apple.security.network.server`, `com.apple.symptoms.NetworkOfInterest`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.CompanionLink`, `com.apple.PerfPowerServices.data-donation`, `com.apple.StatusKit.client`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.authkit.client`, `com.apple.authkit.client.private`, `com.apple.coreduet.knowledge`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.duet.activityscheduler.allow`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.private.MobileContainerManager.otherIdLookup`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.application-service-browse`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.corewifi`, `com.apple.private.dnssd.prohibit-encrypted-dns`, `com.apple.private.logging.admin`, `com.apple.private.memorystatus`, `com.apple.private.necp.policies`, `com.apple.private.nehelper.privileged`, `com.apple.private.process.suspend-resume.any`, `com.apple.private.replicator.migrator`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.skywalk.observe-stats`, `com.apple.private.skywalk.register-user-pipe`, `com.apple.private.userprofiles.read`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.mach-register.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.ts.ipc-posix-shm`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.power-assertions`, `com.apple.security.ts.tmpdir`, `com.apple.symptom_diagnostics.report`, `com.apple.symptoms.nw_activity.database`, `com.apple.telephony.cupolicy-monitor-access`, `com.apple.wifi.manager-access`, `com.apple.wlan.authentication`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.replicatord/replicatord/replicatord.sql`: SQLite database with pairing records and synced widget data, plus -wal and -shm files. ([source](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911))

## Management profile keys

- `allowiPhoneMirroring`: In com.apple.applicationaccess. If false, a Mac (macOS 15 or later) cannot mirror any iPhone. It controls the feature, not the process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowiPhoneWidgetsOnMac`: Set on a supervised iPhone with iOS 17 or later, not on the Mac. If false, its widgets are not allowed on a Mac signed in to the same Apple Account. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.replicatord` (agent): `/System/Library/LaunchAgents/com.apple.replicatord.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iPhone Mirroring said "Timed Out" for months. It was two unrelated bugs.](https://gist.github.com/KauMah/a0fe0bea32fcd5079b58b829a59ed911) (GitHub Gist, 2026-10-11): Full diagnosis with logs, a process sample and database checks, plus a separate iPhone Mirroring bug.
2. [What Is replicatord on Mac? The Remote Widget Sync Daemon](https://www.ribbonmac.com/guides/replicatord-mac) (ribbonmac.com, 2026-11-20): CPU time, memory, sockets and log volume from one Mac on 27.0.1. The site promotes its own app.
3. [macOS 27 Battery Drain Overnight? Find What Wakes Your Mac](https://macos-tahoe.com/blog/macos-27-battery-drain-overnight-sleep-idle-wake-reasons-fix-2026/) (macos-tahoe.com, 2026): Explains why it withdrew its database reset advice and what to record for Apple Support.

## Not known yet

- Result of removing it

## Discuss replicatord

Seen it use too much CPU, or know what is missing here? [Open an issue about replicatord](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=replicatord%3A%20&process=replicatord) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22replicatord%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/replicatord.md)
