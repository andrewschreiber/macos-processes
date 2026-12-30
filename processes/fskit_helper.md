---
name: "fskit_helper"
summary: "Probably opens disk devices for fskitd, the main daemon of FSKit, Apple's system for user-space file systems."
summary_basis: inferred
path: "/usr/libexec/fskit_helper"
kind: daemon
launchd_labels: ["com.apple.fskit.fskit_helper"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fskit\_helper

Probably opens disk devices for fskitd, the main daemon of FSKit, Apple's system for user-space file systems.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | File system extensions (FSKit modules), Mounting disks with an FSKit file system, The mount command with an FSKit module |
| macOS versions | 14, 15, 26, 27. Not in 13. In 14 at `/System/Library/PrivateFrameworks/FSKit.framework/fskit_helper` |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about fskit\_helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskit_helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskit_helper%3A%20&process=fskit_helper) |

## What it does

This launchd daemon runs as root and offers one Mach service, com.apple.fskit.fskit\_helper. Its private entitlements cover disk device access and privacy (TCC) permissions, but Apple does not appear to describe the helper itself.

**History.** Apple lists FSKit as available from macOS 15.4; no source found says when this helper first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fskit_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fskit_helper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- FSKit file systems would probably fail to mount from disk devices. ([inferred](https://developer.apple.com/forums/thread/788609))

**Supported way to turn it off.** System Settings \> General \> Login Items & Extensions \> info button next to File System Extensions turns individual FSKit modules on or off, not the helper.

## Why it gets busy

- An FSKit module is being mounted from a disk. ([reported](https://developer.apple.com/forums/thread/788609))

## What you can do

- If an FSKit mount of a disk image fails with "Permission denied", attach it with hdiutil and mount it without sudo, which one developer says can leave the device node owned by root. **Risk:** Low risk; one developer's guess, not confirmed, and it may not help with physical disks. ([reported](https://developer.apple.com/forums/thread/798328?answerId=856416022))
- If fskitd logs "Attempt to start disabled extension", turn the module on in System Settings \> General \> Login Items & Extensions \> info button next to File System Extensions. **Risk:** The module's code will handle your disks, so enable only modules from a developer you trust. ([documented](https://developer.apple.com/forums/thread/776322))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fskit.fskit_helper`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.security.disk-device-access`

</details>

## launchd jobs

- `com.apple.fskit.fskit_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.fskit.fskit_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [FSKit module mount fails with permission error on physical disks](https://developer.apple.com/forums/thread/788609) (Apple Developer Forums, 2025): Shows fskitd calling the helper, then error 13 on a physical disk, with a device ownership workaround.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss fskit\_helper

Seen it use too much CPU, or know what is missing here? [Open an issue about fskit\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fskit_helper%3A%20&process=fskit_helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fskit_helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fskit_helper.md)
