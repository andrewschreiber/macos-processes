---
name: "storagekitd"
summary: "Root daemon of Apple's StorageKit framework that tracks disk state and does privileged disk work for clients such as diskutil."
summary_basis: documented
path: "/usr/libexec/storagekitd"
kind: daemon
launchd_labels: ["com.apple.storagekitd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# storagekitd

Root daemon of Apple's StorageKit framework that tracks disk state and does privileged disk work for clients such as diskutil.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Disk Utility, diskutil command, Mounting and repairing disks, Resizing APFS containers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about storagekitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storagekitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storagekitd%3A%20&process=storagekitd) |

## What it does

Kandji's researchers found that diskutil sends it mount requests, which it passes on by calling diskarbitrationd. Microsoft found that some operations, such as disk repair, start directly under it, so file system tools, including third-party ones such as NTFS or ExtFS tools from Paragon or Tuxera, can appear as its child processes.

**History.** The man page is dated November 11, 2016. Apple fixed several StorageKit security flaws in macOS 15.1, 15.2 and 15.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.storagekitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/storagekitd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.69 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.7 to 3.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Privileged disk operations by StorageKit clients would probably fail or wait. ([inferred](https://unix.com/man-page/mojave/8/storagekitd))
- Killing it during an APFS shrink leaves diskutil hanging at 0% CPU, as a developer reproduced on macOS 27.2.1. ([reported](https://github.com/omacom/omarchy-mac-installer/issues/196))
- A sandboxed app on macOS 26.3 hung waiting for a command it had started. A temporary sandbox exception for com.apple.storagekitd, suggested by an Apple engineer, got around it. ([reported](https://developer.apple.com/forums/thread/815676), not rechecked)

## Why it gets busy

- Shrinking an APFS container: the daemon waits while the kernel moves data, for many minutes in one logged case. ([reported](https://github.com/omacom/omarchy-mac-installer/issues/196))
- Software that polls the disk list. On hosted macOS build VMs, an agent's polling made storagekitd briefly hold a disk open, and ejects failed as busy. ([reported](https://github.com/realkarych/kora/issues/1351))

**Normal or not?** During an APFS shrink, diskutil at 0% CPU does not prove that work has stopped, as users saw kernel disk activity continue. Check disk activity and free space first.

## What you can do

- If diskutil hangs at 0% CPU during an APFS shrink, check with df and iostat whether data is still moving. If disk activity stays low for about ten minutes, restart macOS normally. **Risk:** The container can end up smaller than its partition, hiding some space until it is reclaimed. ([reported](https://github.com/omacom/omarchy-mac-installer/issues/196))
- If a stalled shrink left the container smaller than its partition, restart, then use diskutil apfs resizeContainer to resize to 1 GiB under the partition size, and again with size 0. **Risk:** Changes the live disk layout. One attempt without a restart stalled again. The first step can fail with under about 1 GiB free in the container. ([reported](https://github.com/omacom/omarchy-mac-installer/issues/196))
- If hdiutil fails with a busy disk in an image creation script, create a blank image, attach it once with -nomount, then format and mount it separately. **Risk:** The script must detach the image itself. A wrong device name would format the wrong disk. ([reported](https://github.com/realkarych/kora/issues/1351))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 29, among them private user data (1), protected system storage (5), security controls (1), credentials and keys (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storagekitd`, `com.apple.storagekitd.dm`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.TimeMachine.heritable`, `com.apple.rootless.install`, `com.apple.rootless.storage.ExtensibleSSO`, `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.apfs.unlock`, `com.apple.effaceableaccess.allow`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.LiveFS.connection`, `com.apple.private.apfs.allow-non-sealed`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.asr`, `com.apple.private.bootability`, `com.apple.private.diskarbitrationd.user_audit_token`, `com.apple.private.diskmanagement.set-boot-device`, `com.apple.private.efilogin-helper`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.opendirectoryd.auth-hint`, `com.apple.private.opendirectoryd.securetoken`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.securityd.stash`, `com.apple.private.storage.revoke-access`, `com.apple.private.vfs.snapshot`, `com.apple.unencrypted.system-volume`

</details>

## launchd jobs

- `com.apple.storagekitd` (daemon): `/System/Library/LaunchDaemons/com.apple.storagekitd.plist`

## Security history

- [CVE-2024-44243](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to modify protected parts of the file system. Apple names the component StorageKit, not this process.
- [CVE-2024-44210](https://support.apple.com/en-us/121564), fixed in macOS Sequoia 15.1: An app may be able to access user-sensitive data. Apple names the component StorageKit, not this process.
- [CVE-2025-24176](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: A local attacker may be able to elevate their privileges. Apple names the component StorageKit, not this process.
- [CVE-2025-24107](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: A malicious app may be able to gain root privileges. Apple names the component StorageKit, not this process.
- [CVE-2024-44224](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: A malicious app may be able to gain root privileges. Apple names the component StorageKit, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mitigate storagekitd idle-exit kills during APFS resize](https://github.com/omacom/omarchy-mac-installer/pull/296) (GitHub, 2026-12-10): Why macOS can end the daemon as idle while it is still working.
2. [Wait for a busy macOS pressure image creation to clear](https://github.com/realkarych/kora/issues/1351) (GitHub, 2026-11-11): Traces busy-disk errors in automated image creation on macOS build machines.
3. [Resize can stall after the APFS shrink, leaving the container smaller than disk0s2](https://github.com/omacom/omarchy-mac-installer/issues/196) (GitHub, 2026-11-06): Logs, reproduction and recovery steps for the stalled APFS shrink on macOS 27.
4. [Uncovering Apple Vulnerabilities: diskarbitrationd and storagekitd Audit Part 3](https://www.iru.com/blog/macos-audit-story-part3) (Iru (formerly Kandji), 2025-02-21): How diskutil, storagekitd and diskarbitrationd handle mounts, and flaws Apple has fixed.
5. [Analyzing CVE-2024-44243, a macOS System Integrity Protection bypass through kernel extensions](https://www.microsoft.com/en-us/security/blog/2025/01/13/analyzing-cve-2024-44243/) (Microsoft Security Blog, 2025-01-13): Why defenders should monitor this daemon's child processes.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss storagekitd

Seen it use too much CPU, or know what is missing here? [Open an issue about storagekitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=storagekitd%3A%20&process=storagekitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22storagekitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storagekitd.md)
