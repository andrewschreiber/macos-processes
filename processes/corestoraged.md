---
name: "corestoraged"
summary: "Manages CoreStorage volumes, the older macOS volume layer used for encrypted Mac OS Extended (HFS+) disks and older Fusion Drives."
summary_basis: documented
path: "/usr/libexec/corestoraged"
kind: daemon
launchd_labels: ["com.apple.corestorage.corestoraged"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corestoraged

Manages CoreStorage volumes, the older macOS volume layer used for encrypted Mac OS Extended (HFS+) disks and older Fusion Drives.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Encrypted Mac OS Extended (HFS+) disks, Older encrypted Time Machine backup disks, FileVault on HFS+ volumes, Fusion Drive on older macOS versions, Disk Utility and diskutil coreStorage |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about corestoraged](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corestoraged%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corestoraged%3A%20&process=corestoraged) |

## What it does

This root daemon's layer sits between the disk partition and the file system and can join several partitions into one logical volume. APFS has encryption built in and does not need CoreStorage.

**History.** CoreStorage arrived in Mac OS X Lion. The daemon's man page is dated April 8, 2010. Apple says macOS 28 and later will support Mac OS Extended only on unencrypted volumes. Reports conflict on macOS 27: one user could not mount encrypted volumes normally, while another read encrypted HFS+ disks on 27.2.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corestoraged"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corestoraged`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Managing CoreStorage volumes, such as encrypted HFS+ disks, would probably fail or stall; no source describes the exact effect. (inferred)

## Why it gets busy

- A CoreStorage volume needs management. (documented)
- Possibly encryption of an HFS+ volume: in 2015 an admin assumed this, but saw no matching disk reads and writes in Activity Monitor. ([reported](https://lists.apple.com/archives/fed-talk/2015/Apr/msg00027.html), not rechecked)

**Normal or not?** The man page says launchd starts it when a CoreStorage volume needs management. To check for such volumes, run diskutil cs list in Terminal.

## What you can do

- Convert an encrypted Mac OS Extended volume to APFS: select it in Disk Utility and choose Edit \> Convert to APFS. **Risk:** Back up first. Apple says not for encrypted Time Machine backup disks. ([documented](https://support.apple.com/en-us/125615))
- Decrypt the volume: unlock it in Finder, Control-click it and choose Decrypt. Check progress with diskutil cs list. **Risk:** Removes encryption. Can take a long time on large volumes. Apple says not for encrypted Time Machine backup disks. ([documented](https://support.apple.com/en-us/125615))
- Back up, then erase the volume in Disk Utility as APFS or APFS (Encrypted). **Risk:** Permanently deletes all data on the volume. ([documented](https://support.apple.com/en-us/125615))

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.corestorage.corestoraged.plist`: The daemon's launchd job, listed in its man page. ([source](https://www.unix.com/man-page/mojave/1/corestoraged/))

## launchd jobs

- `com.apple.corestorage.corestoraged` (daemon): `/System/Library/LaunchDaemons/com.apple.corestorage.corestoraged.plist`

## Security history

- [CVE-2021-30777](https://support.apple.com/102849), fixed in macOS Big Sur 11.5: A malicious application may be able to gain root privileges. Apple's entry names CoreStorage, not corestoraged. Apple names the component CoreStorage, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 27 Golden Gate does not actually support CoreStorage or HFS+ volumes](https://wadetregaskis.com/macos-27-golden-gate-does-not-actually-support-corestorage-or-hfs-volumes/) (wadetregaskis.com, 2026-10-31): Shows exact errors for mounting, converting and erasing CoreStorage volumes on macOS 27, without naming the daemon.
2. [About support for encrypted Mac OS Extended disks in macOS 28 or later](https://support.apple.com/en-us/125615) (Apple Support): Apple's steps to find, convert, decrypt or reformat affected disks.
3. [Golden Gate Does Not Actually Support CoreStorage](https://mjtsai.com/blog/2026/11/02/golden-gate-does-not-actually-support-corestorage/) (Michael Tsai, 2026-11-02): Collects conflicting reports, including encrypted HFS+ disks readable on macOS 27.2.1.
4. [What is happening to encrypted HFS+?](https://eclecticlight.co/2026/07/28/what-is-happening-to-encrypted-hfs/) (The Eclectic Light Company, 2026-07-28): Explains why CoreStorage existed and what ending encrypted HFS+ support affects.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss corestoraged

Seen it use too much CPU, or know what is missing here? [Open an issue about corestoraged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corestoraged%3A%20&process=corestoraged) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corestoraged%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corestoraged.md)
