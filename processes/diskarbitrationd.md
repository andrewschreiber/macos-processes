---
name: "diskarbitrationd"
summary: "Watches for disks and file systems, notifies apps, and controls how volumes mount and which program may claim a disk."
summary_basis: documented
path: "/usr/libexec/diskarbitrationd"
kind: daemon
launchd_labels: ["com.apple.diskarbitrationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diskarbitrationd

Watches for disks and file systems, notifies apps, and controls how volumes mount and which program may claim a disk.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | External drives, USB sticks and memory cards, Mounting and ejecting volumes in Finder, Disk Utility, Custom mount rules in /etc/fstab |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about diskarbitrationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskarbitrationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskarbitrationd%3A%20&process=diskarbitrationd) |

## What it does

It runs as root, is kept running by launchd, and matches /etc/fstab mount points by volume UUID or label. It links Apple's FSKit, UserFS and LiveFS frameworks, so it probably also works with file systems outside the kernel.

**History.** The man page is dated July 18, 2004. In 2026 a developer reported that macOS 26 ignored the ro and noauto options in /etc/fstab for external volumes; we found no Apple confirmation.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diskarbitrationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/diskarbitrationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.44 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps that use the Disk Arbitration framework are not told when disks and file systems appear. (documented)
- Mount requests and disk claims through Disk Arbitration are not handled, so new drives would probably not mount by themselves. (inferred)
- Ejecting volumes from Finder would probably fail, because a log shows this process making the unmount request. ([inferred](https://eclecticlight.co/2025/12/22/when-the-finder-suffers-premature-ejection-a-longstanding-bug/))

## Why it gets busy

- An external drive is connected. One user on macOS 11 saw high CPU use for 5 to 40 seconds each time, cause not confirmed. ([reported](https://talk.tidbits.com/t/macos-diskarbitrationd/20049))
- An external USB drive is failing, as seen by one user. ([reported](https://talk.tidbits.com/t/macos-diskarbitrationd/20049))
- A volume fails its quick file system check. A full check then runs and must pass before the volume mounts, so mounting can take longer. ([reported](https://developer.apple.com/forums/thread/786270))

## What you can do

- If it stays busy, eject external drives one at a time, watching the process. Test any drive that triggers it with another cable and port. **Risk:** Pulling a drive without ejecting can damage its file system. Copy important data off a suspect drive first. (inferred)
- Run First Aid on the startup disk from macOS Recovery. One forum user suggests this, but reported no result. **Risk:** May write repairs to the disk; back up first. ([reported](https://talk.tidbits.com/t/macos-diskarbitrationd/20049))
- If macOS 26 seems to ignore /etc/fstab rules, run the mount command to check the volume's real options. **Risk:** Changes nothing. Do not rely on an fstab read-only rule until you have confirmed it. ([reported](https://developer.apple.com/forums/thread/844839))

## What it can reach

- **Entitlements:** 11, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DiskArbitration.diskarbitrationd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.datavault.metadata`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.private.LiveFS.connection`, `com.apple.private.allow-external-storage`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.fskit.module-runner`, `com.apple.private.security.disk-device-access`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.private.xpc.launchd.ios-system-session`

</details>

## Files

- `/etc/fstab`: User-defined mount points and options.
- `/var/log/diskarbitrationd.log`: Detailed log, written with the -d option.
- `/var/run/diskarbitrationd.pid`: Listed in the daemon's man page.

## Management profile keys

- `com.apple.configuration.diskmanagement.settings: Restrictions.ExternalStorage`: Sets external storage to allowed, read-only or disallowed on supervised Macs with macOS 15 or later. Read-only mounts only inherently read-only media, such as DVDs, and blocks writable USB drives. ([source](https://support.apple.com/guide/deployment/dep2b9f009ed/web))

## launchd jobs

- `com.apple.diskarbitrationd` (daemon): `/System/Library/LaunchDaemons/com.apple.diskarbitrationd.plist`

## Security history

- [CVE-2026-132356](https://support.apple.com/en-us/150143), fixed in macOS 27.3: An app may be able to gain root privileges. Apple names the component DiskArbitration, not this process.
- [CVE-2026-112570](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An app may be able to break out of its sandbox. Apple names the component DiskArbitration, not this process.
- [CVE-2025-43316](https://support.apple.com/en-us/125110), fixed in macOS 26: A malicious app may be able to gain root privileges. Apple names the component DiskArbitration, not this process.
- [CVE-2024-40855](https://support.apple.com/en-us/121238), fixed in macOS 15: A sandboxed app may be able to access sensitive user data. Apple names the component DiskArbitration, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS Tahoe appears to ignore /etc/fstab ro and noauto — findings and workaround](https://developer.apple.com/forums/thread/844839) (Apple Developer Forums, 2026): Tests fstab rules on macOS 26, with a workaround using mount approval callbacks.
2. [When the Finder suffers premature ejection: a longstanding bug](https://eclecticlight.co/2025/12/22/when-the-finder-suffers-premature-ejection-a-longstanding-bug/) (The Eclectic Light Company, 2025-12-22): Log evidence of how a Finder eject reaches this process, and workarounds for false Force Eject dialogs.
3. [How can I get the system to use my FSModule for probing?](https://developer.apple.com/forums/thread/786270) (Apple Developer Forums): An Apple engineer explains file system checks before mounting and confirms a probing bug in the daemon.
4. [macOS, diskarbitrationd](https://talk.tidbits.com/t/macos-diskarbitrationd/20049) (TidBITS Talk, 2022-09-22): Users compare high CPU use on macOS 11 with a healthy Mac. No confirmed fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss diskarbitrationd

Seen it use too much CPU, or know what is missing here? [Open an issue about diskarbitrationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diskarbitrationd%3A%20&process=diskarbitrationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diskarbitrationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskarbitrationd.md)
