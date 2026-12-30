---
name: "KernelEventAgent"
summary: "Shows kernel messages when a disk is full or a file server stops responding."
summary_basis: documented
path: "/usr/sbin/KernelEventAgent"
kind: daemon
launchd_labels: ["com.apple.KernelEventAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# KernelEventAgent

Shows kernel messages when a disk is full or a file server stops responding.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/kerneleventagent)

## Why it gets busy

- A mounted file server stops responding. The process handles the event and can notify the user again after a timeout. ([keith.github.io](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html), documented)
- A volume, including a mounted read-write disk image, runs out of space; a 2012 mailing list post showed it logging low disk events. ([lists.apple.com](https://lists.apple.com/archives/darwin-kernel/2012/Nov/msg00003.html), reported, not rechecked)

## Is KernelEventAgent a virus?

The genuine KernelEventAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.KernelEventAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/KernelEventAgent`.

## Can I disable KernelEventAgent?

- Disk full messages would probably not appear. (inferred)
- Unresponsive file server messages would probably not appear. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does KernelEventAgent do?

launchd runs it as root and keeps it alive; Apple's man page says it is meant to be started by the system, not run directly, and that its few options are debugging aids.

**Starts.** Kept running by launchd.

**Connected with.** Disk full warnings, Unresponsive file server messages, Mounted network volumes.

**History.** The man page is dated October 4, 2005.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Private user data**

- `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.KernelEventAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.KernelEventAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [KERNELEVENTAGENT(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html) (keith.github.io): Apple's man page on the web, with the debug, verbose, file system and timeout options.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about KernelEventAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KernelEventAgent%3A%20&process=KernelEventAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KernelEventAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
