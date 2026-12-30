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

macOS 14, 15, 26, 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/applekeystored)

## Is applekeystored a virus?

The genuine applekeystored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.applekeystored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/applekeystored`.

## What does applekeystored do?

It runs as root from a launchd daemon job. Its entitlements cover the keystore, FileVault, encrypted APFS volume keys, boot policy and the Preboot volume, so it probably helps with keys for FileVault and startup, but Apple's man page says only that it performs keybag management operations.

**Starts.** On demand.

**Connected with.** FileVault, Data Protection.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 17, among them protected system storage (4), security controls (1), credentials and keys (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.applekeystored`, `com.apple.applekeystored.notification`.

<details><summary>All 17 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.install`
- `com.apple.rootless.storage.OpenDirectory`
- `com.apple.rootless.volume.Preboot`
- `com.apple.rootless.volume.iSCPreboot`

**Security controls**

- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.config.bind_kek_to_kb`
- `com.apple.keystore.config.set.user_uuid`
- `com.apple.keystore.device`
- `com.apple.keystore.domain.select`
- `com.apple.keystore.filevault`
- `com.apple.keystore.stash.access`
- `com.apple.private.applecredentialmanager.allow`

**Other**

- `com.apple.apfs.wvek`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.mobileactivationd.spi`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.applekeystored` (daemon): `/System/Library/LaunchDaemons/com.apple.applekeystored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about applekeystored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applekeystored%3A%20&process=applekeystored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applekeystored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
