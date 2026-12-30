---
name: "asr"
summary: "Apple Software Restore copies disk images onto volumes, clones APFS volumes and containers, and can multicast disk images."
summary_basis: documented
path: "/usr/sbin/asr"
kind: daemon
launchd_labels: ["com.apple.asr"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# asr

Apple Software Restore copies disk images onto volumes, clones APFS volumes and containers, and can multicast disk images.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/asr)

## Why it gets busy

- A restore or clone is copying to a target disk. ([keith.github.io](https://keith.github.io/xcode-man-pages/asr.8.html), documented)
- An imagescan is adding checksums to a disk image for efficient restores, and may also reorder it for multicast. ([keith.github.io](https://keith.github.io/xcode-man-pages/asr.8.html), documented)
- A multicast server or client is streaming an image, with network load set by the configured data rate. ([keith.github.io](https://keith.github.io/xcode-man-pages/asr.8.html), documented)
- A backup app is making a bootable system copy. ([bombich.com](https://bombich.com/kb/ccc6/creating-and-restoring-data-only-backups), reported)

**Normal or not?** Expect it while a restore, clone or bootable backup is running. If a multicast client seems stuck, note that by default it waits forever for data, because its timeout is 0.

## What you can do

- If bootable copies fail with "Resource Busy" on macOS 15.2, update to macOS 15.3 or later, which SuperDuper's developer says fixed this. **Risk:** Full macOS update; the developer warns that a finished copy may still not boot in some situations. ([mjtsai.com](https://mjtsai.com/blog/2024/12/16/macos-15-2-breaks-bootable-backups/), reported)
- If asr reports a "codec overrun" error, check the source image with: hdiutil verify, followed by the image path. **Risk:** Does not repair the image; a corrupt one must be replaced. ([keith.github.io](https://keith.github.io/xcode-man-pages/asr.8.html), documented)
- Delete any volumes named ASRDataVolume or ASRNewVolume left by a failed clone in Disk Utility. **Risk:** Erases the whole volume. Check the name and disk first, and make sure no copy is running. ([bombich.com](https://bombich.com/kb/ccc6/creating-and-restoring-data-only-backups), reported)
- If system cloning keeps failing, back up only the Data volume, then install macOS over that backup if you need it to boot. **Risk:** Not bootable until macOS is installed. Choosing the wrong disk in the installer changes that disk. ([tidbits.com](https://tidbits.com/2024/12/16/macos-15-2-sequoia-breaks-bootable-backups-in-superduper/), reported)

## Is asr a virus?

The genuine asr is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.asr"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/asr`.

## Can I disable asr?

- On Big Sur or later, third-party apps need Apple's own utility to copy the sealed system volume. ([bombich.com](https://bombich.com/kb/ccc6/creating-and-restoring-data-only-backups), reported)
- Synology Active Backup for Business can fail with error -3, "Failed to run asr". ([synoforum.com](https://www.synoforum.com/threads/has-macos-sequoia-15-x-broken-abb.14237/), reported)
- Interrupting asr after it starts writing probably leaves the target incomplete. If asr itself fails then, it erases the target and leaves it unmounted. ([keith.github.io](https://keith.github.io/xcode-man-pages/asr.8.html), inferred)

## What does asr do?

This command-line tool must run as root and is also registered as a root launchd daemon, com.apple.asr. It can restore APFS snapshots, differences between snapshots, and paired System and Data volumes; Carbon Copy Cloner uses it to copy the system on Big Sur and later.

**Starts.** On demand.

**Connected with.** Disk Utility (Restore), Carbon Copy Cloner legacy bootable copies, SuperDuper bootable backups, Synology Active Backup for Business, Disk imaging and multicast deployment.

**History.** Per the man page, it began as a field service restoration tool, became a general restore mechanism and installation helper, and later gained APFS support. A macOS 15.2 bug broke bootable copies; SuperDuper's developer reported it fixed in 15.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 11, among them protected system storage (2), security controls (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.asr`.
- **Network:** Only for network restores, from an http or https URL or an asr:// multicast stream. A multicast server uses port 7800 and advertises itself with Bonjour by default.

<details><summary>All 11 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.internal-installer-equivalent`
- `com.apple.rootless.volume.iSCPreboot`

**Security controls**

- `com.apple.private.amfi.version-restriction`
- `com.apple.private.security.bootpolicy.readonly`

**Other**

- `com.apple.InstallerDiagnostics.PermittedClient`
- `com.apple.apfs.unlock`
- `com.apple.authorization.extract-password`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.storage.revoke-access`
- `com.apple.private.vfs.snapshot`
- `com.apple.unencrypted.system-volume`

</details>

## Files

- `ASRDataVolume, ASRNewVolume`: APFS volume names, not files. They can remain on the destination disk after a failed copy. ([source](https://bombich.com/kb/ccc6/creating-and-restoring-data-only-backups))

## launchd jobs

- `com.apple.asr` (daemon): `/System/Library/LaunchDaemons/com.apple.asr.plist`

## Security history

- [CVE-2024-54477](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to access user-sensitive data. Apple names the component Apple Software Restore, not this process.

## Discussion elsewhere

1. [macOS 15.2 Breaks Bootable Backups](https://mjtsai.com/blog/2024/12/16/macos-15-2-breaks-bootable-backups/) (mjtsai.com, 2024-12-16): Follows the bug from first report to 15.3 fix, with backup app developers' statements.
2. [ASR(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/asr.8.html) (keith.github.io): Apple's man page on the web, with all options, multicast settings and error notes.
3. [Why you shouldn't try cloning your Apple silicon Mac's startup disk](https://eclecticlight.co/2024/06/03/why-you-shouldnt-try-cloning-your-apple-silicon-macs-startup-disk/) (eclecticlight.co, 2024-06-03): Explains why installing macOS is more reliable than asr cloning on Apple silicon.
4. [Cannot replicate a bootable Big Sur using asr.](https://developer.apple.com/forums/thread/659120) (developer.apple.com, 2020-09): Collects exact asr errors and broken seal results from the Big Sur betas.
5. [Creating legacy bootable copies of macOS (Big Sur and later)](https://bombich.com/kb/ccc6/creating-and-restoring-data-only-backups) (bombich.com): Lists known asr failures by macOS version, including kernel panics and unbootable USB devices.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about asr](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=asr%3A%20&process=asr) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22asr%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
