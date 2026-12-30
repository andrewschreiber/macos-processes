---
name: "bootinstalld"
summary: "Installs system-provided packages while the Mac starts up, working with system_installd and softwareupdated."
summary_basis: documented
path: "/usr/libexec/bootinstalld"
kind: daemon
launchd_labels: ["com.apple.bootinstalld"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bootinstalld

Installs system-provided packages while the Mac starts up, working with system\_installd and softwareupdated.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/bootinstalld)

## Why it gets busy

- The Mac starts up with system-provided packages waiting to be installed. ([unix.com](https://www.unix.com/man-page/mojave/8/bootinstalld/), documented)

## Is bootinstalld a virus?

The genuine bootinstalld is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bootinstalld"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/bootinstalld`.

## Can I disable bootinstalld?

- System-provided packages set to install at startup would probably not be installed. (inferred)

## What does bootinstalld do?

launchd starts it automatically as root, and its man page says not to invoke it manually. Its entitlements include a private connection to system\_installd and the right to install into locations protected by System Integrity Protection.

**Starts.** On demand.

**Connected with.** Software Update.

**History.** The man page is dated February 2, 2017, in both macOS Mojave (10.14) and macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.7 to 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.bootinstalld`.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.install`

**Credentials and keys**

- `com.apple.keystore.filevault`

**Other**

- `com.apple.private.securityd.stash`
- `com.apple.private.system_installd.connection`

</details>

## Files

- `/private/var/install/boot-install.db`: State file for the boot-time installation mechanism. ([source](https://www.unix.com/man-page/mojave/8/bootinstalld/))

## launchd jobs

- `com.apple.bootinstalld` (daemon): `/System/Library/LaunchDaemons/com.apple.bootinstalld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about bootinstalld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bootinstalld%3A%20&process=bootinstalld) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bootinstalld%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
