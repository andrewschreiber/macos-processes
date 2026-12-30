---
name: "keybagd"
summary: "Probably loads and maintains keybags, the sets of wrapped keys protecting files and keychain items, for the system's key store."
summary_basis: inferred
path: "/usr/libexec/keybagd"
kind: daemon
launchd_labels: ["com.apple.mobile.keybagd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# keybagd

Probably loads and maintains keybags, the sets of wrapped keys protecting files and keychain items, for the system's key store.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Data Protection, FileVault |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about keybagd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keybagd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keybagd%3A%20&process=keybagd) |

## What it does

A 2011 iOS security talk describes keybagd as the daemon that loads the system keybag into the AppleKeyStore kernel service at boot. It also said keybagd stores that keybag and handles passcode changes. No source found describes its work on a Mac, so the same role there is an inference. On macOS 27.3 it runs as root from startup, links the AppleKeyStore and APFS frameworks, and has entitlements for FileVault key operations, key escrow, and personas.

**History.** It existed on iOS by 2011, but no source found says when it first appeared on macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.keybagd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/keybagd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.6 to 1.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 30, among them credentials and keys (10). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.keybagd.mach`, `com.apple.mobile.keybagd.xpc`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.config.bind_kek_to_kb`, `com.apple.keystore.config.set.user_uuid`, `com.apple.keystore.device`, `com.apple.keystore.device.verify`, `com.apple.keystore.escrow.create`, `com.apple.keystore.filevault`, `com.apple.keystore.stash.access`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.migrate-musr-system-keychain`, `com.apple.private.syncbubble-keychain`

**Other:** `com.apple.apfs.wvek`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.seshat`, `com.apple.private.CacheDelete`, `com.apple.private.WebClips.read-write`, `com.apple.private.persona-mgmt`, `com.apple.private.persona.modify`, `com.apple.private.security.container-manager`, `com.apple.private.security.datavault.controller`, `com.apple.private.security.disk-device-access`, `com.apple.private.usermanagerhelper`, `com.apple.private.vfs.dataless-manipulation`, `com.apple.private.vfs.dataless-resolver`, `com.apple.private.xpc.launchd.userspace-reboot`, `com.apple.private.xpc.launchd.userspace-reboot-now`, `com.apple.private.xpc.persona-creator`, `com.apple.private.xpc.persona-manager`, `com.apple.security.enterprise-volume-access`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.mobile.keybagd` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.keybagd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iPhone Data Protection in Depth](https://www.slideshare.net/seguridadapple/iphone-data-protection-in-depth) (SlideShare, 2011): Shows how keybagd, AppleKeyStore, and the system keybag fit together on early iOS, not the Mac.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss keybagd

Seen it use too much CPU, or know what is missing here? [Open an issue about keybagd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=keybagd%3A%20&process=keybagd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22keybagd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/keybagd.md)
