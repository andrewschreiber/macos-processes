---
name: "userfs_helper"
summary: "Probably a root helper that handles disk device access for Apple's private UserFS framework, which runs some file systems outside the kernel."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/UserFS.framework/Resources/userfs_helper"
kind: daemon
launchd_labels: ["com.apple.filesystems.userfs_helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# userfs\_helper

Probably a root helper that handles disk device access for Apple's private UserFS framework, which runs some file systems outside the kernel.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/userfs_helper)

## Is userfs\_helper a virus?

The genuine userfs\_helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.userfs_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserFS.framework/Resources/userfs_helper`.

## What does userfs\_helper do?

launchd starts it, and other processes reach it through the Mach service com.apple.filesystems.userfs\_helper; it has disk device entitlements and links IOKit. A 2022 look at macOS Ventura found FAT, exFAT and NTFS modules loaded by UVFSService, which userfsd starts, but no Apple description of userfs\_helper was found.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.filesystems.userfs_helper`.

<details><summary>All 3 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.security.disk-device-access`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.filesystems.userfs_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.filesystems.userfs_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about userfs\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userfs_helper%3A%20&process=userfs_helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userfs_helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
