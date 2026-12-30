---
name: "nfsd"
summary: "The NFS server daemon. It shares folders from this Mac with other computers over the Network File System protocol."
summary_basis: documented
path: "/sbin/nfsd"
kind: daemon
launchd_labels: ["com.apple.nfsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nfsd

The NFS server daemon. It shares folders from this Mac with other computers over the Network File System protocol.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/nfsd)

## Why it gets busy

- NFS clients read, write or mount exported folders, which nfsd serves with several threads. ([leancrew.com](https://leancrew.com/all-this/man/man8/nfsd.html), documented)
- A virtual machine or container, for example with Vagrant or Docker, does a lot of file work in a project folder over NFS. (inferred)

**Normal or not?** It is expected on a Mac that shares folders over NFS. Run "nfsd status" to see if the service is enabled and running, and read /etc/exports to see what is shared. If you did not set up an export, find out which tool wrote that file.

## What you can do

- Run "nfsd checkexports" to find errors in /etc/exports, correct them, then run "sudo nfsd update" to reload the file. **Risk:** The check changes nothing. After the update, clients can lose access to folders you removed. ([leancrew.com](https://leancrew.com/all-this/man/man8/nfsd.html), documented)
- If a mount fails because nfsd cannot read the folder, give /sbin/nfsd Full Disk Access in System Settings \> Privacy & Security, then restart the service. **Risk:** nfsd can then read protected data, and too wide an export can expose it to the network. ([leancrew.com](https://leancrew.com/all-this/man/man8/nfsd.html), documented)
- If Vagrant stops with "Could not kickstart service com.apple.nfsd" on macOS 14.4 or later, update Vagrant. A fix was merged in August 2024. Some users got past it with "sudo nfsd update". **Risk:** A Vagrant update can affect plugins. The manual command did not work for every user. ([github.com](https://www.github.com/hashicorp/vagrant/issues/13364), reported)
- If a share from this Mac hangs after about 5 idle minutes on macOS 15.5 or later, have the client list the folder at least every 5 minutes. **Risk:** This only avoids the hang, whose cause is not known, and adds regular network and disk activity. ([developer.apple.com](https://developer.apple.com/forums/thread/786323), reported, not rechecked)

## Is nfsd a virus?

The genuine nfsd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.nfsd"' PID && echo "signed by Apple"
```

Apple's file is at `/sbin/nfsd`.

## Can I disable nfsd?

- Other computers, virtual machines and containers cannot mount or use this Mac's NFS exports. ([leancrew.com](https://leancrew.com/all-this/man/man8/nfsd.html), documented)
- Vagrant environments cannot mount NFS synced folders. (inferred)

**Supported way to turn it off.** sudo nfsd disable turns the service off across restarts, and sudo nfsd enable turns it on again. sudo nfsd stop stops the running daemon.

## What does nfsd do?

launchd normally starts nfsd as root. It needs the exports file /etc/exports, and the service must be enabled. At startup it loads the list of exported folders into the kernel, then answers both NFS requests and MOUNT requests from clients. The same binary is also the admin command to enable, disable, start, stop, update and check the service.

**Starts.** Restarted under conditions.

**Connected with.** NFS file sharing from this Mac (/etc/exports), Vagrant NFS synced folders, Docker volumes that use NFS.

**History.** The man page says nfsd and mountd first appeared in 4.4BSD. mountd was merged into nfsd in Darwin 9.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Network:** It listens on port 2049 by default. MOUNT requests use any available port, registered with portmap, unless a fixed port is set. An nfs.conf option controls Bonjour advertising.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.private.system-nfssvc`
- `com.apple.private.xpc.launchd.system-job-bootstrap`

</details>

## Files

- `/etc/exports`: The export list, required for the Mac to act as an NFS server. ([source](https://leancrew.com/all-this/man/man8/nfsd.html))
- `/etc/nfs.conf`: NFS settings, such as ports, threads, TCP or UDP, Bonjour and log level. ([source](https://leancrew.com/all-this/man/man5/nfs.conf.html))
- `/var/run/nfsd.pid`: The running nfsd's process ID. ([source](https://leancrew.com/all-this/man/man8/nfsd.html))
- `/var/run/mountdtab`: Outstanding mounts served to clients. ([source](https://leancrew.com/all-this/man/man8/nfsd.html))

## launchd jobs

- `com.apple.nfsd` (daemon): `/System/Library/LaunchDaemons/com.apple.nfsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Vagrant issue 13364: NFS synced folders fail on macOS Sonoma 14.4](https://www.github.com/hashicorp/vagrant/issues/13364) (GitHub, 2024-03-14): Explains why Vagrant could not restart nfsd after macOS 14.4, with workarounds and the fix.
2. [Kernel panic using Vagrant synced folders via NFS beginning with macOS 15.4](https://developer.apple.com/forums/thread/787220) (Apple Developer Forums, 2025-06): An Apple engineer ties the panic to kernel mbuf management, not NFS itself.
3. [NFS shares seem to die after 5 mins on Sequoia 15.5](https://developer.apple.com/forums/thread/786323) (Apple Developer Forums, 2025-05): Describes the idle hang with timing tests. A later post reports it on macOS 26.1.
4. [NFS.CONF(5)](https://leancrew.com/all-this/man/man5/nfs.conf.html) (leancrew.com): macOS 15.2 man page copy listing every NFS server setting.
5. [Revisiting Docker for Mac's performance with NFS volumes](https://www.jeffgeerling.com/blog/2020/revisiting-docker-macs-performance-nfs-volumes/) (jeffgeerling.com, 2020-03-13): Shows how and why a developer sets up nfsd for Docker volumes.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about nfsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nfsd%3A%20&process=nfsd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nfsd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
