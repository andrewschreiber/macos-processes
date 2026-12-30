---
name: "systemmigrationd"
summary: "Carries out Mac migrations, serving Setup Assistant requests to move accounts, apps, files and settings to a Mac."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SystemMigration.framework/Resources/systemmigrationd"
kind: daemon
launchd_labels: ["com.apple.installandsetup.systemmigrationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# systemmigrationd

Carries out Mac migrations, serving Setup Assistant requests to move accounts, apps, files and settings to a Mac.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Migration Assistant, Setup Assistant, Time Machine |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about systemmigrationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemmigrationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemmigrationd%3A%20&process=systemmigrationd) |

## What it does

It runs as root, offers several Mach services and only accepts callers with a private Apple entitlement; Microsoft researchers found that Migration Assistant reaches it only through Setup Assistant. Its com.apple.rootless.install.heritable entitlement lets child processes write to locations protected by System Integrity Protection, so unexpected child processes deserve attention.

**History.** In May 2023 Microsoft described Migraine, a System Integrity Protection bypass through this daemon's child processes, which Apple had fixed on May 18, 2023.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.installandsetup.systemmigrationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemMigration.framework/Resources/systemmigrationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Transfers with Migration Assistant or Setup Assistant would probably fail. ([inferred](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection/))

## Why it gets busy

- A migration may be running; Apple says large transfers might need hours and might seem to pause occasionally. ([inferred](https://support.apple.com/en-us/102613))
- One user sees it running after starting up with a Time Machine drive connected, which then may refuse to eject; another user with a drive attached does not. ([reported](https://www.mac-forums.com/threads/ejecting-external-drive.380385/))

## What you can do

- If a Time Machine drive will not eject and no migration or backup is running, try stopping systemmigrationd in Activity Monitor, then eject it. This worked for one user. **Risk:** May interrupt a running migration. One user saw it return after starting up with the drive connected. ([reported](https://www.mac-forums.com/threads/ejecting-external-drive.380385/))
- If a migration seems to pause, give it time: large transfers might need hours. Before a transfer, turn off any antivirus, firewall or VPN software on both Macs until you are done. **Risk:** The Macs may have less protection until you turn that software on again after the transfer. ([documented](https://support.apple.com/en-us/102613))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`, all files (Full Disk Access).
- **Entitlements:** 47, among them private user data (3), protected system storage (4), credentials and keys (4), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.installandsetup.systemmigrationd.Customize`, `com.apple.installandsetup.systemmigrationd.Debug`, `com.apple.installandsetup.systemmigrationd.Management`.
- **Network:** Apple says Migration Assistant picks the fastest link: direct Wi-Fi, infrastructure Wi-Fi, Ethernet or Thunderbolt. The daemon's Wi-Fi entitlements fit this, but no source shows which process opens the connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.access.read`

**Protected system storage:** `com.apple.private.security.storage.wifi`, `com.apple.rootless.datavault.controller`, `com.apple.rootless.install.heritable`, `com.apple.rootless.volume.Preboot`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.Storage`, `com.apple.private.LocalAuthentication.Storage.SetLockdownMode`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.MobileAsset.SoftwareUpdate`, `com.apple.apfs.wvek`, `com.apple.bluetooth.system`, `com.apple.fileprovider.import-cookie`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.CoreAnalytics.RolloverEvents.allow`, `com.apple.private.admin.writeconfig`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.backupd.session`, `com.apple.private.bmk.allow`, `com.apple.private.boot-time-install`, `com.apple.private.configurationprofiles.bootstraptoken.readonly`, `com.apple.private.corewifi`, `com.apple.private.migrationhelper.allow`, `com.apple.private.opendirectoryd.BootstrapToken`, `com.apple.private.opendirectoryd.auth-hint`, `com.apple.private.opendirectoryd.identity`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.smb.timemachine-control`, `com.apple.private.storagekitd.destructive`, `com.apple.private.system_installd.connection`, `com.apple.securebackupd.access`, `com.apple.security.application-groups`, `com.apple.security.lockdownmode.read`, `com.apple.softwareupdate.manage_daemon`, `com.apple.wifi.autojoin`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.hostap`, `com.apple.wifi.restore_join_configuration`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## Files

- `/Library/SystemMigration/Queue`: Queue of migration requests, protected by System Integrity Protection. Microsoft reported in 2023 that the daemon renames a request to In-Flight while handling it. ([source](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection/))

## Management profile keys

- `com.apple.systemmigration: CustomBehavior`: Sets custom source and target paths for a system migration. Apple's example maps folders from a Windows computer. Available since macOS 10.12.4. ([source](https://developer.apple.com/documentation/devicemanagement/systemmigration.md))
- `com.apple.configuration.migration-assistant.settings`: Declaration that configures Migration Assistant during Setup Assistant on supervised Macs: requires or excludes paths, excludes accounts, and controls migration of privacy settings. Needs macOS 26.4 or later. ([source](https://developer.apple.com/documentation/devicemanagement/migrationassistantsettings.md))

## launchd jobs

- `com.apple.installandsetup.systemmigrationd` (daemon): `/System/Library/LaunchDaemons/com.apple.installandsetup.systemmigrationd.plist`

## Security history

- [CVE-2023-32369](https://support.apple.com/en-us/106333), fixed in macOS Ventura 13.4: An app may be able to modify protected parts of the file system. Apple names the component libxpc, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [New macOS vulnerability, Migraine, could bypass System Integrity Protection](https://www.microsoft.com/en-us/security/blog/2023/05/30/new-macos-vulnerability-migraine-could-bypass-system-integrity-protection/) (Microsoft Security Blog, 2023-05-30): Explains how requests reach the daemon, why its child processes matter, and what defenders can watch for.
2. [Ejecting external drive](https://www.mac-forums.com/threads/ejecting-external-drive.380385/) (Mac-Forums, 2026-06-27): Users compare when it returns after a restart and whether macOS 26.5 updates changed the eject problem.
3. [Why do I have to "Force Eject" my Time Machine backup?](https://www.mac-forums.com/threads/why-do-i-have-to-force-eject-my-time-machine-backup.380328/) (Mac-Forums, 2026-05-22): One user's step-by-step tests of a Time Machine drive kept busy by the daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss systemmigrationd

Seen it use too much CPU, or know what is missing here? [Open an issue about systemmigrationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=systemmigrationd%3A%20&process=systemmigrationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22systemmigrationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/systemmigrationd.md)
