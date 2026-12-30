---
name: "DiskUnmountWatcher"
summary: "Removes the cached credentials kept for a mount point when its volume is unmounted."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/KerberosHelper/Helpers/DiskUnmountWatcher"
kind: agent
launchd_labels: ["com.apple.security.DiskUnmountWatcher"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DiskUnmountWatcher

Removes the cached credentials kept for a mount point when its volume is unmounted.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/diskunmountwatcher)

## Why it gets busy

- A disk or volume disappears, and launchd starts it on the Disk Arbitration DiskDisappeared event. ([github.com](https://github.com/apple-oss-distributions/KerberosHelper/blob/main/com.apple.security.DiskUnmountWatcher.plist), documented)

**Normal or not?** It is expected to appear after a disk or share goes away.

## Is DiskUnmountWatcher a virus?

The genuine DiskUnmountWatcher is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DiskUnmountWatcher"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/KerberosHelper/Helpers/DiskUnmountWatcher`.

## Can I disable DiskUnmountWatcher?

- Cached credentials for an unmounted volume would probably stay in the session longer than needed. (inferred)

## What does DiskUnmountWatcher do?

Part of Apple's private KerberosHelper framework, it runs in the logged-in user's graphical session. Apple's published source shows that it builds a label from the event's volume path and releases the network authentication entry with that label.

**Starts.** On demand.

**Connected with.** Network file shares that use Kerberos or other cached network credentials, Unmounting or ejecting volumes.

**History.** It has existed since at least OS X 10.9: a January 2014 bug report from 10.9.1 shows it at the same path. Its man page is dated December 1, 2016.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.security.DiskUnmountWatcher` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.security.DiskUnmountWatcher.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [DiskUnmountWatcher.c](https://raw.githubusercontent.com/apple-oss-distributions/KerberosHelper/main/Source/DiskUnmountWatcher.c) (Apple open source on GitHub): Apple's source code for releasing a credential entry after an unmount.
2. [com.apple.security.DiskUnmountWatcher.plist](https://github.com/apple-oss-distributions/KerberosHelper/blob/main/com.apple.security.DiskUnmountWatcher.plist) (Apple open source on GitHub): The launchd job: disk event trigger, background spawn type and session limit.
3. [Apple helpers started while no job runs stop the service until a person ends them](https://github.com/jerryfane/macserve/issues/340) (GitHub, 2026-12-26): Shows it starting in a job account's session on a host during a macOS VM install.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about DiskUnmountWatcher](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DiskUnmountWatcher%3A%20&process=DiskUnmountWatcher) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DiskUnmountWatcher%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
