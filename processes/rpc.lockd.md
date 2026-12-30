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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | NFS network shares mounted on the Mac, NFS file sharing from the Mac (nfsd), File locking by apps that open files on an NFS share |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about rpc.lockd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.lockd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.lockd%3A%20&process=rpc.lockd) |

## What it does

launchd starts it, and it makes sure that rpc.statd, which monitors the hosts that hold locks, is running. NFS versions 2 and 3 need this separate lock protocol, called NLM, while version 4 has locking built in.

**History.** The man page says a version appeared in SunOS 4, but not when it came to macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpc"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/rpc.lockd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- File locks shared with the server on NFSv2 and NFSv3 mounts. Apps that lock files there can wait or fail. (inferred)
- Lock requests from NFSv2 and NFSv3 clients when this Mac is the server. (inferred)

**Supported way to turn it off.** Per NFSv2 or NFSv3 mount: use the mount\_nfs option nolocks (no locking) or locallocks (locks stay on this Mac). For a default, set nfs.client.mount.options in /etc/nfs.conf.

## Why it gets busy

- An app locks files on a mounted NFS share, or NFS clients request locks from this Mac. ([documented](https://leancrew.com/all-this/man/man8/rpc.lockd.html))
- On a Mac OS X 10.6.5 server, one user saw it take all CPU power while NFS clients froze. No cause was confirmed. (reported)
- The host monitor cache is set to zero, so each lock and unlock needs extra traffic with the client's rpc.statd. ([documented](https://leancrew.com/all-this/man/man8/rpc.lockd.html))

**Normal or not?** Runs only while NFS needs locking. By default it stays for 180 seconds after the last NFS mount that needs locks is unmounted or the NFS server stops.

## What you can do

- For "lockd not responding", check for a firewall or NAT on or between client and server that blocks lock traffic. **Risk:** Checking changes nothing; opening the firewall exposes more network services. ([reported](https://web.archive.org/web/20261119114635/https://discussions.apple.com/thread/1885518), not rechecked)
- Set a fixed port with nfs.lockd.port in /etc/nfs.conf, so that a firewall rule can match it. **Risk:** Locking can fail if another service uses that port. rpc.statd has its own setting, nfs.statd.port. ([documented](https://leancrew.com/all-this/man/man5/nfs.conf.html))
- Mount the NFSv2 or NFSv3 share with the locallocks option, so that the Mac handles locks, not the server. **Risk:** The server and other clients do not see these locks, so two computers can change the same file at once and damage it. ([documented](https://keith.github.io/xcode-man-pages/mount_nfs.8.html))
- Raise nfs.lockd.verbose in /etc/nfs.conf to get more lockd logging. **Risk:** The log can grow. Set it back to 0, the default, afterward. ([documented](https://leancrew.com/all-this/man/man5/nfs.conf.html))

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.lockd`.
- **Network:** Accepts TCP and UDP on any available port unless nfs.lockd.port is set. It contacts other hosts over UDP by default.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.xpc.launchd.system-job-bootstrap`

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

Most useful first, by focus, evidence, resolution and how recent it is.

1. [NFS volume, lockd not responding](https://web.archive.org/web/20261119114635/https://discussions.apple.com/thread/1885518) (Apple Community, 2009, archived copy): How to tell a firewall problem from a fault in the server's lock daemon.
2. [lockd not responding](https://web.archive.org/web/20261118071245/https://discussions.apple.com/thread/251670551) (Apple Community, archived copy): A Catalina user's NFS mount worked only with the Mac firewall off, even with the daemons allowed.
3. [OSX and Linux NFS shares](https://mauserrifle.nl/linux/osx-and-linux-nfs-shares/) (Mauserrifle.nl, 2010-06-03): The kernel log message on a Leopard client of a Debian server, and the nolocks workaround.

## Not known yet

- Result of removing it

## Discuss rpc.lockd

Seen it use too much CPU, or know what is missing here? [Open an issue about rpc.lockd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.lockd%3A%20&process=rpc.lockd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.lockd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rpc.lockd.md)
