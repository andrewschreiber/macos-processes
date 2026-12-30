---
name: "dynamic_pager"
summary: "Tells the kernel what base name to use for virtual memory swap files and clears old ones at boot."
summary_basis: documented
path: "/sbin/dynamic_pager"
kind: daemon
launchd_labels: ["com.apple.dynamic_pager"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dynamic\_pager

Tells the kernel what base name to use for virtual memory swap files and clears old ones at boot.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/dynamic_pager)

## Why it gets busy

- Startup, when it deletes old swap files and prepares the swap directory. ([github.com](https://github.com/apple-oss-distributions/system_cmds/blob/main/dynamic_pager/dynamic_pager.c), documented)

**Normal or not?** In Apple's published source it runs once at boot and exits, so its absence from a process list does not by itself mean that swap is broken.

## Is dynamic\_pager a virus?

The genuine dynamic\_pager is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dynamic_pager"' PID && echo "signed by Apple"
```

Apple's file is at `/sbin/dynamic_pager`.

## Can I disable dynamic\_pager?

- Old swap files may not be cleared at boot, and a custom base name would not be set. ([github.com](https://github.com/apple-oss-distributions/system_cmds/blob/main/dynamic_pager/dynamic_pager.c), inferred)
- Swap itself may continue. Apple's source comments say the kernel can still create swap files if this program's setup fails. ([github.com](https://github.com/apple-oss-distributions/system_cmds/blob/main/dynamic_pager/dynamic_pager.c), documented)

## What does dynamic\_pager do?

Apple's published source sets or reads the kernel setting vm.swapfileprefix, deletes leftover files whose names start with "swap", and does not move memory pages itself. The launchd job in macOS 27.3 runs as root and is marked as kept alive, unlike the run-once job in the published source, so the shipped version may differ.

**Starts.** Restarted under conditions.

**Connected with.** Virtual memory, Swap files, Swap Used in Activity Monitor.

**History.** An older version created swap files itself and could stay running to add or remove them as memory demand changed. The current published source does not; a 2025 Hacker News comment says the kernel now creates them.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Protected system storage**

- `com.apple.rootless.volume.VM`

</details>

## Files

- `/private/var/vm/swapfile*`: Default swap file location and base name, per the man page.
- `/System/Library/LaunchDaemons/com.apple.dynamic_pager.plist`: The launchd job, called the configuration file in the man page.

## launchd jobs

- `com.apple.dynamic_pager` (daemon): `/System/Library/LaunchDaemons/com.apple.dynamic_pager.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [system\_cmds/dynamic\_pager/dynamic\_pager.c](https://github.com/apple-oss-distributions/system_cmds/blob/main/dynamic_pager/dynamic_pager.c) (GitHub (Apple open source)): Apple's code shows each step and why it never exits with a failure status.
2. [Apple's Darwin OS and XNU Kernel Deep Dive](https://news.ycombinator.com/item?id=43597778) (Hacker News, 2025-04-06): Comments compare old and current versions and explain how swap file creation moved into the kernel.
3. [Section 8.11. The Dynamic Pager Program](https://flylib.com/books/en/3.126.1.94/1/) (flylib.com): Book chapter on Mac OS X memory, partly on the original dynamic\_pager design; current macOS works differently.
4. [Mac Virtual Memory – What it is, the Swap Location, and How to Disable Swap in Mac OS X](https://osxdaily.com/?p=8412) (OS X Daily, 2010-10-08): Old article on turning swap off, with its own warning against it and mixed reader reports.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about dynamic\_pager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dynamic_pager%3A%20&process=dynamic_pager) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dynamic_pager%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
