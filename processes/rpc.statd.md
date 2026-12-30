---
name: "rpc.statd"
summary: "Tracks restarts of computers that share NFS file locks with this Mac, and reports this Mac's restart after a crash."
summary_basis: documented
path: "/usr/sbin/rpc.statd"
kind: daemon
launchd_labels: ["com.apple.statd.notify"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rpc.statd

Tracks restarts of computers that share NFS file locks with this Mac, and reports this Mac's restart after a crash.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | NFS network shares mounted on the Mac, NFS file sharing from the Mac (nfsd), File locking on NFS shares (rpc.lockd) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about rpc.statd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.statd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.statd%3A%20&process=rpc.statd) |

## What it does

It has two launchd services: statd, which works beside the lock daemon rpc.lockd, and statd.notify (com.apple.statd.notify), which tells other hosts that the Mac restarted.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpc"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/rpc.statd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Monitored file locking on NFS shares would be affected, because rpc.lockd depends on statd. ([documented](https://leancrew.com/all-this/man/man8/rpc.lockd.html))
- Other hosts are not told that this Mac restarted, so locks from before the crash may stay on them. (inferred)
- If this Mac is the NFS server, Mac clients mounting with remote locks, the default, should fail with "RPC prog. not avail". ([documented](https://manp.gs/mac/8/mount_nfs))

## Why it gets busy

- The Mac restarted after a crash while monitoring other hosts, so statd.notify contacts each of them. ([documented](https://leancrew.com/all-this/man/man8/rpc.statd.html))
- A monitored host is gone for good, which the daemon cannot detect. statd.notify probably retries for 10 minutes, then hourly, for up to 24 hours. ([inferred](https://leancrew.com/all-this/man/man8/rpc.statd.html))
- The log level was raised with nfs.statd.verbose or -d. Level three or more writes increasing amounts of debug messages. ([documented](https://leancrew.com/all-this/man/man8/rpc.statd.html))

**Normal or not?** Expected whenever rpc.lockd runs: when the Mac serves NFS, or a program has asked for a file lock on a mounted NFS share. It exits shortly after it is no longer needed.

## What you can do

- If a mount fails with "can't mount with remote locks when server is not running rpc.statd", start statd on the NFS server, not the Mac. **Risk:** Opens another RPC service on the server; needs admin access there. ([reported](https://qiita.com/ajsai/items/57bf7ef422430f5d499c))
- If the server cannot run statd, mount the NFSv2 or NFSv3 share with the locallocks option, so the Mac handles locks itself. **Risk:** The server and other clients do not see these locks, so two computers writing to the same file can damage it. ([documented](https://manp.gs/mac/8/mount_nfs))
- Run rpc.statd -l to list the monitored hosts, then rpc.statd -N hostname to stop notifying one that no longer exists. **Risk:** If the host still exists, it is not told of this Mac's restart and may keep old locks. ([documented](https://leancrew.com/all-this/man/man8/rpc.statd.html))
- To give statd a fixed port, set nfs.statd.port in /etc/nfs.conf. **Risk:** A port already in use may stop statd from working. ([documented](https://leancrew.com/all-this/man/man5/nfs.conf.html))

## What it can reach

- **Entitlements:** none.
- **Network:** Exchanges RPC status messages, including restart notices (SM\_NOTIFY), with the NFS servers and clients it monitors. By default it accepts UDP and TCP on any available port, and contacts hosts over UDP unless nfs.statd.send\_using\_tcp is set.

## Files

- `/var/db/statd.status`: Lasting record of the monitored hosts. ([source](https://leancrew.com/all-this/man/man8/rpc.statd.html))
- `/etc/nfs.conf`: NFS configuration; nfs.statd options set the port, transport and log level. ([source](https://leancrew.com/all-this/man/man5/nfs.conf.html))
- `/var/run/statd.pid`: Process ID of the current statd. ([source](https://leancrew.com/all-this/man/man8/rpc.statd.html))
- `/var/run/statd.notify.pid`: Process ID of the current statd.notify. ([source](https://leancrew.com/all-this/man/man8/rpc.statd.html))

## launchd jobs

- `com.apple.statd.notify` (daemon): `/System/Library/LaunchDaemons/com.apple.statd.notify.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [NFS mount from macOS Big Sur fails when the server is not running rpc.statd (Japanese)](https://qiita.com/ajsai/items/57bf7ef422430f5d499c) (Qiita, 2021-01-03): Full error on Big Sur 11.1 and the commands that start statd on a Raspbian server.
2. [mount\_nfs(8) macOS man page](https://manp.gs/mac/8/mount_nfs) (manp.gs): Lock options, the missing statd error, and checking a server with rpcinfo.
3. [nfs.conf(5) macOS man page](https://leancrew.com/all-this/man/man5/nfs.conf.html) (leancrew.com): Every nfs.statd option with its default.
4. [rpc.lockd(8) macOS man page](https://leancrew.com/all-this/man/man8/rpc.lockd.html) (leancrew.com): The lock daemon that starts statd, and when it runs and exits.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss rpc.statd

Seen it use too much CPU, or know what is missing here? [Open an issue about rpc.statd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.statd%3A%20&process=rpc.statd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.statd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rpc.statd.md)
