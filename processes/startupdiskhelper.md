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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/startupdiskhelper)

## Why it gets busy

- Probably when someone opens Startup Disk settings or selects another startup disk. (inferred)

## Is startupdiskhelper a virus?

The genuine startupdiskhelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.startupdiskhelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/startupdiskhelper`.

## Can I disable startupdiskhelper?

- Changing the startup disk in System Settings would probably fail. ([unix.com](https://www.unix.com/man-page/mojave/8/startupdiskhelper/), inferred)

## What does startupdiskhelper do?

Apple's Mojave man page says it is not meant to be run directly. In macOS 27.3 it is a launchd daemon that runs as root, offers the Mach service com.apple.startupdiskhelper, and has entitlements for system NVRAM, the recovery boot mode, bootability, FileVault keys, and volume ownership and secure token records in Open Directory.

**Starts.** On demand.

**Connected with.** Startup Disk settings.

**History.** macOS Mojave had a man page for it, dated November 11, 2016; macOS 27.3 has none.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.startupdiskhelper`.

<details><summary>All 7 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.filevault`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.security.nvram.recovery-boot-mode`

**Other**

- `com.apple.private.bootability`
- `com.apple.private.opendirectoryd.ownership.grant`
- `com.apple.private.opendirectoryd.ownership.read`
- `com.apple.private.opendirectoryd.securetoken`

</details>

## launchd jobs

- `com.apple.startupdiskhelper` (daemon): `/System/Library/LaunchDaemons/com.apple.startupdiskhelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [mojave man page for startupdiskhelper](https://www.unix.com/man-page/mojave/8/startupdiskhelper/) (unix.com, 2016-11-11): A copy of Apple's short man page.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about startupdiskhelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=startupdiskhelper%3A%20&process=startupdiskhelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22startupdiskhelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
