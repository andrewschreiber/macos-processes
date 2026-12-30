---
name: "rpcbind"
summary: "Tells network clients, such as those of NFS file sharing, which port an RPC service uses. It replaces portmap."
summary_basis: documented
path: "/usr/sbin/rpcbind"
kind: daemon
launchd_labels: ["com.apple.rpcbind"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# rpcbind

Tells network clients, such as those of NFS file sharing, which port an RPC service uses. It replaces portmap.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/rpcbind)

## Normal or not?

The man page says launchd starts rpcbind when the first RPC server, such as the NFS server, tries to register.

## What you can do

- If rpcbind crashed, restart all RPC servers on this Mac so that they register again. **Risk:** Clients lose access during the restart. ([keith.github.io](https://keith.github.io/xcode-man-pages/rpcbind.8.html), documented)
- If you did not mean to share files over NFS, check /etc/exports and run: sudo nfsd status. To turn NFS off, run: sudo nfsd disable. **Risk:** Other computers can no longer mount this Mac's NFS shares. ([keith.github.io](https://keith.github.io/xcode-man-pages/nfsd.8.html), documented)

## Is rpcbind a virus?

The genuine rpcbind is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.rpcbind"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/rpcbind`.

## Can I disable rpcbind?

- RPC calls to services on this Mac, which need rpcbind running, according to the man page. ([keith.github.io](https://keith.github.io/xcode-man-pages/rpcbind.8.html), documented)
- RPC servers that had already registered; after a crash, all must be restarted. ([keith.github.io](https://keith.github.io/xcode-man-pages/rpcbind.8.html), documented)
- Probably mounts of this Mac's NFS shares, because clients look up the NFS mount service's port through the port mapper. ([keith.github.io](https://keith.github.io/xcode-man-pages/nfsd.8.html), inferred)

**Supported way to turn it off.** No switch for rpcbind itself was found. For the NFS server, which registers with it: sudo nfsd disable. Other RPC services can still start rpcbind.

## What does rpcbind do?

RPC servers register their program numbers and addresses with rpcbind, which cannot be run from the command line. It supports protocol versions 2, 3 and 4; the newer two are needed for IPv6.

**Starts.** Restarted under conditions.

**Connected with.** NFS file sharing (nfsd), ONC RPC services, rpcinfo command.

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
- **Listening sockets:** `OnDemandTickler`.
- **Network:** The port mapper service uses port 111 on TCP and UDP. Without -h, it accepts UDP requests on all addresses of the Mac. hosts\_access rules can limit access by IP address.

## Files

- `/System/Library/LaunchDaemons/com.apple.rpcbind.plist`: launchd job file. The man page says options such as -h and -v belong here. ([source](https://keith.github.io/xcode-man-pages/rpcbind.8.html))
- `/usr/share/sandbox/rpcbind.sb`: Sandbox profile. ([source](https://keith.github.io/xcode-man-pages/rpcbind.8.html))

## launchd jobs

- `com.apple.rpcbind` (daemon): `/System/Library/LaunchDaemons/com.apple.rpcbind.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, result of removing it, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about rpcbind](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=rpcbind%3A%20&process=rpcbind) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22rpcbind%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
