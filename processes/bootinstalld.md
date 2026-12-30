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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Software Update |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about bootinstalld](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bootinstalld%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bootinstalld%3A%20&process=bootinstalld) |

## What it does

launchd starts it automatically as root, and its man page says not to invoke it manually. Its entitlements include a private connection to system\_installd and the right to install into locations protected by System Integrity Protection.

**History.** The man page is dated February 2, 2017, in both macOS Mojave (10.14) and macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.bootinstalld"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/bootinstalld`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.7 to 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- System-provided packages set to install at startup would probably not be installed. (inferred)

## Why it gets busy

- The Mac starts up with system-provided packages waiting to be installed. ([documented](https://www.unix.com/man-page/mojave/8/bootinstalld/))

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.bootinstalld`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.install`

**Credentials and keys:** `com.apple.keystore.filevault`

**Other:** `com.apple.private.securityd.stash`, `com.apple.private.system_installd.connection`

</details>

## Files

- `/private/var/install/boot-install.db`: State file for the boot-time installation mechanism. ([source](https://www.unix.com/man-page/mojave/8/bootinstalld/))

## launchd jobs

- `com.apple.bootinstalld` (daemon): `/System/Library/LaunchDaemons/com.apple.bootinstalld.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss bootinstalld

Seen it use too much CPU, or know what is missing here? [Open an issue about bootinstalld](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bootinstalld%3A%20&process=bootinstalld) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bootinstalld%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bootinstalld.md)
