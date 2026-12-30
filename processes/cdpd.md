---
name: "cdpd"
summary: "Reportedly handles iCloud Data Protection, which syncs the root keys of end-to-end encrypted iCloud data only between your own devices."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreCDP.framework/Versions/A/Resources/cdpd"
kind: agent
launchd_labels: ["com.apple.cdpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cdpd

Reportedly handles iCloud Data Protection, which syncs the root keys of end-to-end encrypted iCloud data only between your own devices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud Keychain, Apple Account sign-in, Account recovery key, End-to-end encrypted iCloud data |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about cdpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cdpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cdpd%3A%20&process=cdpd) |

## What it does

This launchd agent runs as the logged-in user and offers the Mach service com.apple.cdp.daemon. Its entitlements, which also cover secure backup, suggest that it coordinates a Mac's access to end-to-end encrypted iCloud data; Apple has no man page for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.cdpd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreCDP.framework/Versions/A/Resources/cdpd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably joining or repairing iCloud Keychain trust on this Mac, as cdpd holds the entitlements for joining the keychain circle. (inferred)
- Probably recovery key setup and its follow-up notices, as cdpd holds entitlements for both. (inferred)

## What it can reach

- **Entitlements:** 31, among them credentials and keys (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.cdp.daemon`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.keychain.circle.join`, `com.apple.private.keychain.sysbound`, `keychain-access-groups`, `keychain-cloud-circle`, `restore-keychain`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.internal`, `com.apple.cdp.followup`, `com.apple.cdp.recoverykey`, `com.apple.cdp.statemachine`, `com.apple.cdp.telemetry`, `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.cdp.walrus.pcskeys`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.ckks.currentitempointers_read`, `com.apple.private.ckks.currentitempointers_write`, `com.apple.private.ckks.plaintextfields`, `com.apple.private.followup`, `com.apple.private.octagon`, `com.apple.private.octagon.walrus`, `com.apple.private.protectedcloudstorage.keysyncing`, `com.apple.private.rtcreportingd`, `com.apple.private.security.initial-sync`, `com.apple.securebackupd.access`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.cdpd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.cdpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss cdpd

Seen it use too much CPU, or know what is missing here? [Open an issue about cdpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cdpd%3A%20&process=cdpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cdpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cdpd.md)
