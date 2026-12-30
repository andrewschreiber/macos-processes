---
name: "rpc.lockd"
summary: "Handles file and record locks for NFS network shares, whether the Mac is client or server."
summary_basis: documented
path: "/usr/sbin/rpc.lockd"
kind: daemon
launchd_labels: ["com.apple.lockd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rpc.lockd

Handles file and record locks for NFS network shares, whether the Mac is client or server.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/rpc.lockd)

## Why is rpc.lockd using so much CPU?

- An app locks files on a mounted NFS share, or NFS clients request locks from this Mac. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.lockd.html), documented)
- On a Mac OS X 10.6.5 server, one user saw it take all CPU power while NFS clients froze. No cause was confirmed. (reported)
- The host monitor cache is set to zero, so each lock and unlock needs extra traffic with the client's rpc.statd. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.lockd.html), documented)

**Normal or not?** Runs only while NFS needs locking. By default it stays for 180 seconds after the last NFS mount that needs locks is unmounted or the NFS server stops.

## What you can do

- For "lockd not responding", check for a firewall or NAT on or between client and server that blocks lock traffic. **Risk:** Checking changes nothing; opening the firewall exposes more network services. ([discussions.apple.com](https://web.archive.org/web/20261119114635/https://discussions.apple.com/thread/1885518), reported, not rechecked)
- Set a fixed port with nfs.lockd.port in /etc/nfs.conf, so that a firewall rule can match it. **Risk:** Locking can fail if another service uses that port. rpc.statd has its own setting, nfs.statd.port. ([leancrew.com](https://leancrew.com/all-this/man/man5/nfs.conf.html), documented)
- Mount the NFSv2 or NFSv3 share with the locallocks option, so that the Mac handles locks, not the server. **Risk:** The server and other clients do not see these locks, so two computers can change the same file at once and damage it. ([keith.github.io](https://keith.github.io/xcode-man-pages/mount_nfs.8.html), documented)
- Raise nfs.lockd.verbose in /etc/nfs.conf to get more lockd logging. **Risk:** The log can grow. Set it back to 0, the default, afterward. ([leancrew.com](https://leancrew.com/all-this/man/man5/nfs.conf.html), documented)

## Is rpc.lockd a virus?

The genuine rpc.lockd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpc"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/rpc.lockd`.

## Can I disable rpc.lockd?

- File locks shared with the server on NFSv2 and NFSv3 mounts. Apps that lock files there can wait or fail. (inferred)
- Lock requests from NFSv2 and NFSv3 clients when this Mac is the server. (inferred)

**Supported way to turn it off.** Per NFSv2 or NFSv3 mount: use the mount\_nfs option nolocks (no locking) or locallocks (locks stay on this Mac). For a default, set nfs.client.mount.options in /etc/nfs.conf.

## What does rpc.lockd do?

launchd starts it, and it makes sure that rpc.statd, which monitors the hosts that hold locks, is running. NFS versions 2 and 3 need this separate lock protocol, called NLM, while version 4 has locking built in.

**Starts.** Restarted under conditions.

**Connected with.** NFS network shares mounted on the Mac, NFS file sharing from the Mac (nfsd), File locking by apps that open files on an NFS share.

**History.** The man page says a version appeared in SunOS 4, but not when it came to macOS.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.lockd`.
- **Network:** Accepts TCP and UDP on any available port unless nfs.lockd.port is set. It contacts other hosts over UDP by default.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.xpc.launchd.system-job-bootstrap`

</details>

## Files

- `/var/run/lockd.pid`: Process ID of the current daemon. ([source](https://leancrew.com/all-this/man/man8/rpc.lockd.html))
- `/etc/nfs.conf`: NFS configuration. The nfs.lockd options set port, transport, grace period, logging and shutdown delay. ([source](https://leancrew.com/all-this/man/man5/nfs.conf.html))
- `/System/Library/LaunchDaemons/com.apple.lockd.plist`: The launchd job. ([source](https://leancrew.com/all-this/man/man8/rpc.lockd.html))

## launchd jobs

- `com.apple.lockd` (daemon): `/System/Library/LaunchDaemons/com.apple.lockd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [NFS volume, lockd not responding](https://web.archive.org/web/20261119114635/https://discussions.apple.com/thread/1885518) (Apple Community, 2009, archived copy): How to tell a firewall problem from a fault in the server's lock daemon.
2. [lockd not responding](https://web.archive.org/web/20261118071245/https://discussions.apple.com/thread/251670551) (Apple Community, archived copy): A Catalina user's NFS mount worked only with the Mac firewall off, even with the daemons allowed.
3. [OSX and Linux NFS shares](https://mauserrifle.nl/linux/osx-and-linux-nfs-shares/) (Mauserrifle.nl, 2010-06-03): The kernel log message on a Leopard client of a Debian server, and the nolocks workaround.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about rpc.lockd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.lockd%3A%20&process=rpc.lockd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.lockd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
