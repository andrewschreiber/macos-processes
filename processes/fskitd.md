---
name: "fskitd"
summary: "Manages mounting of user space file systems through Apple's FSKit, passing kernel requests to the programs that serve those volumes."
summary_basis: documented
path: "/usr/libexec/fskitd"
kind: daemon
launchd_labels: ["com.apple.filesystems.fskitd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fskitd

Manages mounting of user space file systems through Apple's FSKit, passing kernel requests to the programs that serve those volumes.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | External drives and cards in exFAT or MS-DOS (FAT) format, File System Extensions in System Settings, Third-party file systems built on FSKit, such as macFUSE with its FSKit backend, The mount command |
| macOS versions | 14, 15, 26, 27. Not in 13. In 14 at `/System/Library/PrivateFrameworks/FSKit.framework/fskitd` |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about fskitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskitd%3A%20&process=fskitd) |

## What it does

The man page says fskitd coordinates with other daemons and translates requests from the kernel's LIFS file system. FSKit modules are app extensions, from Apple or other developers, that FSKit links to Disk Arbitration and the mount command.

**History.** The man page is dated December 1, 2021. The Eclectic Light Company says FSKit first appeared as a private framework in macOS 14.0; Apple lists the public framework from macOS 15.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fskitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fskitd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.3 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FSKit volumes would probably not mount. (inferred)
- exFAT and FAT drives would probably be affected, because recent macOS versions use FSKit for them. ([inferred](https://eclecticlight.co/2025/11/18/which-local-file-systems-does-macos-26-support/))
- Third-party file systems that use FSKit, such as macFUSE with its FSKit backend, would probably not mount. ([inferred](https://github.com/macfuse/macfuse/issues/1132))

**Supported way to turn it off.** System Settings \> General \> Login Items & Extensions \> File System Extensions turns individual third-party extensions on or off, not fskitd itself.

## Why it gets busy

- launchd starts fskitd when a volume is requested or a previously created one is detected. (documented)
- Probably heavy file activity on a volume served by FSKit. (inferred)

## What you can do

- If a third-party file system is reported as not enabled, turn it on in System Settings \> General \> Login Items & Extensions \> File System Extensions. **Risk:** Lets that developer's extension serve volumes on your Mac; turn on only extensions you installed and trust. ([reported](https://github.com/macfuse/macfuse/issues/1232))
- If an installed extension is not found, update to macOS 26.5 or later, where an Apple engineer says fskitd should stay in sync with the LaunchServices database better. **Risk:** May not be enough; the thread does not confirm a fix. ([documented](https://developer.apple.com/forums/thread/831396))
- If macFUSE mounts through FSKit fail on macOS 15.7.8, use the macFUSE kernel backend or a newer macOS. The reporter's mounts worked on macOS 27.2.1. **Risk:** The backend relies on a third-party kernel extension; a major macOS upgrade can affect other software. ([reported](https://github.com/macfuse/macfuse/issues/1242))
- As a temporary measure for failed macFUSE mounts, users ran: sudo killall fskitd. Eject all external and FSKit volumes first. **Risk:** May interrupt mounted FSKit volumes and lose unsaved writes; a macFUSE maintainer called it by no means a good solution. ([reported](https://github.com/macfuse/macfuse/issues/1132))

## What it can reach

- **Entitlements:** 15, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.filesystems.fskitd`, `com.apple.filesystems.fskitd.livefs`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.network.heritable`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.application-identifier`, `com.apple.fileprovider.enumerate`, `com.apple.private.LiveFS.connection`, `com.apple.private.LiveFS.setmachport`, `com.apple.private.allow-external-storage`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.diskarbitrationd.access`, `com.apple.private.diskarbitrationd.is_fskitd`, `com.apple.private.extensionkit.extension-management`, `com.apple.private.fskit.module-runner`, `com.apple.private.security.restricted-application-groups`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`

</details>

## Files

- `~/Library/Group Containers/group.com.apple.fskit.settings/enabledModules.plist`: Per-user list of enabled FSKit modules, according to a user in a macFUSE issue. ([source](https://github.com/macfuse/macfuse/issues/1132))

## launchd jobs

- `com.apple.filesystems.fskitd` (daemon): `/System/Library/LaunchDaemons/com.apple.filesystems.fskitd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [FSKit backend: fskitd does not report macfuse-local module on macOS 26.6.2 and 27.0 beta (extension registered and enabled)](https://github.com/macfuse/macfuse/issues/1192) (GitHub, 2026-08-23): Logs, many user reports and attempted fixes for an enabled module that fskitd does not list.
2. [FSKit External-Volume Mount Fails During Removable Volumes TCC Authorization](https://developer.apple.com/forums/thread/856011) (Apple Developer Forums, 2026-11): Privacy permission logs for a failed fskitd mount, with an Apple engineer's advice on testing Terminal's access.
3. [FSKit local mounts fail on macOS 15.7.8: fskitd rejects mountVolume call from /sbin/mount (MountError Code=4)](https://github.com/macfuse/macfuse/issues/1242) (GitHub, 2026-12-06): Shows the log error, which the macFUSE maintainer attributes to a bug in macOS 15.7.8.
4. [AppEx lifecycle improvements](https://developer.apple.com/forums/thread/831396) (Apple Developer Forums, 2026-06): An Apple engineer confirms work on fskitd and LaunchServices sync in macOS 26.5.
5. ["File system named macfuse not found" with -obackend=fskit](https://github.com/macfuse/macfuse/issues/1132) (GitHub, 2025-12-10): Long thread with fskitd logs, maintainer comments and a tip for unresponsive extension switches.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss fskitd

Seen it use too much CPU, or know what is missing here? [Open an issue about fskitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskitd%3A%20&process=fskitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fskitd.md)
