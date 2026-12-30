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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about userfs\_helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userfs_helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userfs_helper%3A%20&process=userfs_helper) |

## What it does

launchd starts it, and other processes reach it through the Mach service com.apple.filesystems.userfs\_helper; it has disk device entitlements and links IOKit. A 2022 look at macOS Ventura found FAT, exFAT and NTFS modules loaded by UVFSService, which userfsd starts, but no Apple description of userfs\_helper was found.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.userfs_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/UserFS.framework/Resources/userfs_helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.filesystems.userfs_helper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.security.disk-device-access`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.filesystems.userfs_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.filesystems.userfs_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss userfs\_helper

Seen it use too much CPU, or know what is missing here? [Open an issue about userfs\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=userfs_helper%3A%20&process=userfs_helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22userfs_helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/userfs_helper.md)
