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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Disk full warnings, Unresponsive file server messages, Mounted network volumes |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about KernelEventAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KernelEventAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KernelEventAgent%3A%20&process=KernelEventAgent) |

## What it does

launchd runs it as root and keeps it alive; Apple's man page says it is meant to be started by the system, not run directly, and that its few options are debugging aids.

**History.** The man page is dated October 4, 2005.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.KernelEventAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/KernelEventAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Disk full messages would probably not appear. (inferred)
- Unresponsive file server messages would probably not appear. (inferred)

## Why it gets busy

- A mounted file server stops responding. The process handles the event and can notify the user again after a timeout. ([documented](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html))
- A volume, including a mounted read-write disk image, runs out of space; a 2012 mailing list post showed it logging low disk events. ([reported](https://lists.apple.com/archives/darwin-kernel/2012/Nov/msg00003.html), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyNetworkVolumes`.
- **Entitlements:** 1, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

</details>

## launchd jobs

- `com.apple.KernelEventAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.KernelEventAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [KERNELEVENTAGENT(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/KernelEventAgent.8.html) (keith.github.io): Apple's man page on the web, with the debug, verbose, file system and timeout options.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss KernelEventAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about KernelEventAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=KernelEventAgent%3A%20&process=KernelEventAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22KernelEventAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/kerneleventagent.md)
