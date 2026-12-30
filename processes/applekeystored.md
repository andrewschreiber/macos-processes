---
name: "applekeystored"
summary: "Helper daemon that manages keybags, which hold the wrapped keys protecting encrypted files and keychain items."
summary_basis: documented
path: "/usr/libexec/applekeystored"
kind: daemon
launchd_labels: ["com.apple.applekeystored"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# applekeystored

Helper daemon that manages keybags, which hold the wrapped keys protecting encrypted files and keychain items.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | FileVault, Data Protection |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about applekeystored](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applekeystored%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applekeystored%3A%20&process=applekeystored) |

## What it does

It runs as root from a launchd daemon job. Its entitlements cover the keystore, FileVault, encrypted APFS volume keys, boot policy and the Preboot volume, so it probably helps with keys for FileVault and startup, but Apple's man page says only that it performs keybag management operations.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.applekeystored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/applekeystored`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 17, among them protected system storage (4), security controls (1), credentials and keys (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.applekeystored`, `com.apple.applekeystored.notification`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.install`, `com.apple.rootless.storage.OpenDirectory`, `com.apple.rootless.volume.Preboot`, `com.apple.rootless.volume.iSCPreboot`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.config.bind_kek_to_kb`, `com.apple.keystore.config.set.user_uuid`, `com.apple.keystore.device`, `com.apple.keystore.domain.select`, `com.apple.keystore.filevault`, `com.apple.keystore.stash.access`, `com.apple.private.applecredentialmanager.allow`

**Other:** `com.apple.apfs.wvek`, `com.apple.duet.activityscheduler.allow`, `com.apple.mobileactivationd.spi`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.applekeystored` (daemon): `/System/Library/LaunchDaemons/com.apple.applekeystored.plist`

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

## Discuss applekeystored

Seen it use too much CPU, or know what is missing here? [Open an issue about applekeystored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applekeystored%3A%20&process=applekeystored) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applekeystored%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applekeystored.md)
