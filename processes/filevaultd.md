---
name: "filevaultd"
summary: "Probably a per-user FileVault helper that handles recovery keys and the account credentials tied to them. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/filevaultd"
kind: agent
launchd_labels: ["com.apple.filevaultd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# filevaultd

Probably a per-user FileVault helper that handles recovery keys and the account credentials tied to them. Apple does not document it.

macOS 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/filevaultd)

## Is filevaultd a virus?

The genuine filevaultd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.filevaultd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/filevaultd`.

## What does filevaultd do?

This launchd agent offers the Mach service com.apple.filevault.xpc and links Apple's FileVault framework. Its entitlements cover FileVault recovery keys, Secure Token, Apple Account access and configuration profiles, which suggests user and key work, but no source found confirms its exact tasks.

**Starts.** On demand.

**Connected with.** FileVault, FileVault recovery key.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 12, among them credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.filevault.xpc`.

<details><summary>All 12 entitlements</summary>

**Credentials and keys**

- `com.apple.private.LocalAuthentication.ExtractCredential`
- `com.apple.private.LocalAuthentication.SaveExtractableCredential`
- `keychain-access-groups`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.AuthenticationServicesAgent.fileVaultRecoveryKeys`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.octagon`
- `com.apple.private.opendirectoryd.identity`
- `com.apple.private.opendirectoryd.securetoken`
- `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.filevaultd` (agent): `/System/Library/LaunchAgents/com.apple.filevaultd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about filevaultd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=filevaultd%3A%20&process=filevaultd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22filevaultd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
