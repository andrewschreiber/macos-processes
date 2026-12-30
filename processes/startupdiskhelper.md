---
name: "startupdiskhelper"
summary: "Does the privileged work for Startup Disk settings, where you choose the disk or system the Mac starts from."
summary_basis: documented
path: "/usr/libexec/startupdiskhelper"
kind: daemon
launchd_labels: ["com.apple.startupdiskhelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# startupdiskhelper

Does the privileged work for Startup Disk settings, where you choose the disk or system the Mac starts from.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Startup Disk settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about startupdiskhelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22startupdiskhelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=startupdiskhelper%3A%20&process=startupdiskhelper) |

## What it does

Apple's Mojave man page says it is not meant to be run directly. In macOS 27.3 it is a launchd daemon that runs as root, offers the Mach service com.apple.startupdiskhelper, and has entitlements for system NVRAM, the recovery boot mode, bootability, FileVault keys, and volume ownership and secure token records in Open Directory.

**History.** macOS Mojave had a man page for it, dated November 11, 2016; macOS 27.3 has none.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.startupdiskhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/startupdiskhelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Changing the startup disk in System Settings would probably fail. ([inferred](https://www.unix.com/man-page/mojave/8/startupdiskhelper/))

## Why it gets busy

- Probably when someone opens Startup Disk settings or selects another startup disk. (inferred)

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.startupdiskhelper`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.filevault`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.security.nvram.recovery-boot-mode`

**Other:** `com.apple.private.bootability`, `com.apple.private.opendirectoryd.ownership.grant`, `com.apple.private.opendirectoryd.ownership.read`, `com.apple.private.opendirectoryd.securetoken`

</details>

## launchd jobs

- `com.apple.startupdiskhelper` (daemon): `/System/Library/LaunchDaemons/com.apple.startupdiskhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mojave man page for startupdiskhelper](https://www.unix.com/man-page/mojave/8/startupdiskhelper/) (unix.com, 2016-11-11): A copy of Apple's short man page.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss startupdiskhelper

Seen it use too much CPU, or know what is missing here? [Open an issue about startupdiskhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=startupdiskhelper%3A%20&process=startupdiskhelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22startupdiskhelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/startupdiskhelper.md)
