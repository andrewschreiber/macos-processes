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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/rpc.statd)

## Why it gets busy

- The Mac restarted after a crash while monitoring other hosts, so statd.notify contacts each of them. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.statd.html), documented)
- A monitored host is gone for good, which the daemon cannot detect. statd.notify probably retries for 10 minutes, then hourly, for up to 24 hours. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.statd.html), inferred)
- The log level was raised with nfs.statd.verbose or -d. Level three or more writes increasing amounts of debug messages. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.statd.html), documented)

**Normal or not?** Expected whenever rpc.lockd runs: when the Mac serves NFS, or a program has asked for a file lock on a mounted NFS share. It exits shortly after it is no longer needed.

## What you can do

- If a mount fails with "can't mount with remote locks when server is not running rpc.statd", start statd on the NFS server, not the Mac. **Risk:** Opens another RPC service on the server; needs admin access there. ([qiita.com](https://qiita.com/ajsai/items/57bf7ef422430f5d499c), reported)
- If the server cannot run statd, mount the NFSv2 or NFSv3 share with the locallocks option, so the Mac handles locks itself. **Risk:** The server and other clients do not see these locks, so two computers writing to the same file can damage it. ([manp.gs](https://manp.gs/mac/8/mount_nfs), documented)
- Run rpc.statd -l to list the monitored hosts, then rpc.statd -N hostname to stop notifying one that no longer exists. **Risk:** If the host still exists, it is not told of this Mac's restart and may keep old locks. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.statd.html), documented)
- To give statd a fixed port, set nfs.statd.port in /etc/nfs.conf. **Risk:** A port already in use may stop statd from working. ([leancrew.com](https://leancrew.com/all-this/man/man5/nfs.conf.html), documented)

## Is rpc.statd a virus?

The genuine rpc.statd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpc"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/rpc.statd`.

## Can I disable rpc.statd?

- Monitored file locking on NFS shares would be affected, because rpc.lockd depends on statd. ([leancrew.com](https://leancrew.com/all-this/man/man8/rpc.lockd.html), documented)
- Other hosts are not told that this Mac restarted, so locks from before the crash may stay on them. (inferred)
- If this Mac is the NFS server, Mac clients mounting with remote locks, the default, should fail with "RPC prog. not avail". ([manp.gs](https://manp.gs/mac/8/mount_nfs), documented)

## What does rpc.statd do?

It has two launchd services: statd, which works beside the lock daemon rpc.lockd, and statd.notify (com.apple.statd.notify), which tells other hosts that the Mac restarted.

**Starts.** Restarted under conditions.

**Connected with.** NFS network shares mounted on the Mac, NFS file sharing from the Mac (nfsd), File locking on NFS shares (rpc.lockd).

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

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

1. [NFS mount from macOS Big Sur fails when the server is not running rpc.statd (Japanese)](https://qiita.com/ajsai/items/57bf7ef422430f5d499c) (Qiita, 2021-01-03): Full error on Big Sur 11.1 and the commands that start statd on a Raspbian server.
2. [mount\_nfs(8) macOS man page](https://manp.gs/mac/8/mount_nfs) (manp.gs): Lock options, the missing statd error, and checking a server with rpcinfo.
3. [nfs.conf(5) macOS man page](https://leancrew.com/all-this/man/man5/nfs.conf.html) (leancrew.com): Every nfs.statd option with its default.
4. [rpc.lockd(8) macOS man page](https://leancrew.com/all-this/man/man8/rpc.lockd.html) (leancrew.com): The lock daemon that starts statd, and when it runs and exits.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about rpc.statd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpc.statd%3A%20&process=rpc.statd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpc.statd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
