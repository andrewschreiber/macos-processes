---
name: "mount_nfs"
summary: "Mounts NFS network shares. Also runs briefly at startup to load client settings from /etc/nfs.conf into the kernel."
summary_basis: documented
path: "/sbin/mount_nfs"
kind: daemon
launchd_labels: ["com.apple.nfsconf"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mount\_nfs

Mounts NFS network shares. Also runs briefly at startup to load client settings from /etc/nfs.conf into the kernel.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | NFS network shares, mount command in Terminal, Automounted NFS shares (autofs), NFS client settings in /etc/nfs.conf |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mount\_nfs](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mount_nfs%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mount_nfs%3A%20&process=mount_nfs) |

## What it does

The mount command is expected to run this tool, which calls mount(2) to attach the share to a folder; Apple's man page discourages running it directly. In Apple's published source, configupdate mode writes the nfs.conf client values to the kernel and exits.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mount_nfs"' PID && echo "signed by Apple"
```

Apple's file is at `/sbin/mount_nfs`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New NFS mounts through the mount command fail. (inferred)
- Client settings in /etc/nfs.conf probably do not reach the kernel until the next NFS mount. ([inferred](https://ss64.com/mac/mount_nfs.html))

## Why it gets busy

- A mount with the bg option cannot reach its server and retries in the background up to 10,000 times, one minute apart. (documented)
- /etc/nfs.conf changes, so the launchd job runs the tool again to update the kernel settings. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/NFS/main/mount_nfs/com.apple.nfsconf.plist))
- An automounted share is remounted after sleep dropped the server connection, a pattern an Apple engineer described in a forum thread. ([reported](https://developer.apple.com/forums/thread/837004))

**Normal or not?** A short run as root with the argument configupdate is the launchd job com.apple.nfsconf, at load or after a settings change. A long-lived copy can be a background mount (bg option) still retrying an unreachable server.

## What you can do

- If the server only accepts reserved ports, add the resvport option, for example: sudo mount -t nfs -o resvport server:/path /mountpoint. **Risk:** Needs administrator rights. Does not help with other refusals, such as the server's export list. ([reported](https://forum.proxmox.com/threads/mac-issues-connecting-to-nfs-zfs-on-proxmox.75846))
- If apps hang when the server goes away, mount with intr, or with soft so that file calls fail after a timeout. **Risk:** With soft, a slow server causes app errors, and failed writes can lose data. ([documented](https://leancrew.com/all-this/man/man8/mount_nfs.html))
- If the log shows "System Policy: mount\_nfs deny(1) file-mount" on macOS 26, unmount and remount the share. **Risk:** The denial can come back. Open files are interrupted, and a forced unmount can lose unsaved writes. ([reported](https://developer.apple.com/forums/thread/837004))
- To stop endless background retries for a dead server, remove that mount's bg option or lower its retrycnt value. **Risk:** The share will not mount by itself if the server returns after the retries end. (documented)

## What it can reach

- **Entitlements:** none.
- **Network:** Connects to the NFS server in the mount request, over TCP first, then UDP. The standard NFS port is 2049; NFS versions with a separate mount protocol also use the server's mount daemon. The configupdate run does not attempt a mount.

## Files

- `/etc/nfs.conf`: NFS settings. The tool reads keys starting with nfs.client, including default mount options. ([source](https://leancrew.com/all-this/man/man5/nfs.conf.html))
- `/private/var/tmp/nfsclient_kext.tmp`: Temporary file watched by the com.apple.nfsconf job; a change runs the tool again. ([source](https://raw.githubusercontent.com/apple-oss-distributions/NFS/main/mount_nfs/com.apple.nfsconf.plist))

## launchd jobs

- `com.apple.nfsconf` (daemon): `/System/Library/LaunchDaemons/com.apple.nfsconf.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Kernel Sandbox/System Policy intermittently denies ALL file access (not just mount syscall) on NFS mounts](https://developer.apple.com/forums/thread/837004) (Apple Developer Forums, 2026-07): Long log-based case on macOS 26.5 and 26.6, with Apple engineer replies but no final fix.
2. [Sandboxed applications fail to mount NFS using NetFSMountURLSync](https://developer.apple.com/forums/thread/817611) (Apple Developer Forums, 2026-03): Privacy and sandbox log lines when a sandboxed app mounts NFS. Apple staff suspect a bug.
3. [mount\_nfs.c](https://raw.githubusercontent.com/apple-oss-distributions/NFS/main/mount_nfs/mount_nfs.c) (Apple open source on GitHub): Apple's source code, showing which nfs.conf values reach the kernel and how configupdate works.
4. [\[SOLVED\] Mac issues connecting to NFS/ZFS on Proxmox](https://forum.proxmox.com/threads/mac-issues-connecting-to-nfs-zfs-on-proxmox.75846) (Proxmox Support Forum, 2020-09-13): One user's failed mount, traced to a server requiring reserved ports, with the working command.
5. [MOUNT\_NFS Command: Mount an NFS file system in macOS](https://ss64.com/mac/mount_nfs.html) (SS64): Readable option list, including the configupdate command.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss mount\_nfs

Seen it use too much CPU, or know what is missing here? [Open an issue about mount\_nfs](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mount_nfs%3A%20&process=mount_nfs) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mount_nfs%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mount_nfs.md)
