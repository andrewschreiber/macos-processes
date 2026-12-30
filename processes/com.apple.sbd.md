---
name: "com.apple.sbd"
summary: "iCloud Secure Backup daemon that reportedly helps back up iCloud Keychain and other iCloud keys, encrypted, for recovery after device loss."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CloudServices.framework/Helpers/com.apple.sbd"
kind: agent
launchd_labels: ["com.apple.SecureBackupDaemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.sbd

iCloud Secure Backup daemon that reportedly helps back up iCloud Keychain and other iCloud keys, encrypted, for recovery after device loss.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud Keychain, Passwords app, Keychain recovery on a new device, Apple Account sign-in |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.sbd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.sbd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.sbd%3A%20&process=com.apple.sbd) |

## What it does

The launchd job com.apple.SecureBackupDaemon starts it as an agent for the logged-in user, with entitlements for the escrow service, keychain backup, keybags and Octagon. Apple says it cannot read escrowed keychains but does not name this process; a reader comment on The Eclectic Light Company says it backs up the root keys protecting iCloud containers, not the data, though the article's author thinks it may do more.

**History.** The Eclectic Light Company described it in macOS Big Sur in March 2021; the first macOS version to include it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sbd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudServices.framework/Helpers/com.apple.sbd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably updates to this Mac's iCloud Keychain escrow record, which could affect keychain recovery if you lose all your devices. ([inferred](https://support.apple.com/guide/security/secure-icloud-keychain-recovery-secdeb202947/web))

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> Passwords \> Sync this Mac (Passwords & Keychain on macOS Sonoma or earlier) turns off iCloud Keychain. No separate switch is known.

## Why it gets busy

- A Secure Backup run. The Eclectic Light Company cites Apple for a once-daily schedule, and saw a run shortly after a Mac started up. ([reported](https://eclecticlight.co/2021/03/10/icloud-secure-backup-comes-to-macos/))
- Very high memory use, reported as a leak in an old MacRumors thread; it is not known whether current macOS versions are affected. ([reported](https://forums.macrumors.com/threads/com-apple-sbd-memory-leak.1895535/), not rechecked)

## What you can do

- If memory use keeps growing, turn off iCloud Keychain in System Settings, which one user in an old MacRumors thread said ended the problem. **Risk:** Stops password and passkey syncing on this Mac and ends access to shared password groups. Passwords stay stored locally; check them in the Passwords app first. ([reported](https://forums.macrumors.com/threads/com-apple-sbd-memory-leak.1895535/), not rechecked)

## What it can reach

- **Entitlements:** 23, among them protected system storage (1), credentials and keys (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.SecureBackupDaemon`, `com.apple.SecureBackupDaemon.concurrent`.
- **Network:** Probably connects to Apple's iCloud escrow service, based on its com.apple.escrowservice.access entitlement. The Eclectic Light Company noted that Secure Backup on the Mac seems to prefer Wi-Fi. Exact host names are not known.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.icsc_srp`, `com.apple.keystore.keybag.create`, `com.apple.keystore.keybag.load`, `com.apple.private.keychain-backup-client`, `keychain-access-groups`, `keychain-cloud-circle`, `restore-keychain`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.application-identifier`, `com.apple.authkit.client.internal`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.escrowservice.access`, `com.apple.private.escrow-update`, `com.apple.private.iaaccounts`, `com.apple.private.octagon`, `com.apple.private.octagon.escrow-content`, `com.apple.private.security.daemon-container`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## Management profile keys

- `allowCloudKeychainSync`: In the com.apple.applicationaccess payload, false turns off iCloud Keychain sync (macOS 10.12 or later). Apple does not say whether it stops this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.SecureBackupDaemon` (agent): `/System/Library/LaunchAgents/com.apple.SecureBackupDaemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [iCloud Secure Backup comes to macOS](https://eclecticlight.co/2021/03/10/icloud-secure-backup-comes-to-macos/) (The Eclectic Light Company, 2021-03-10): Lists its log task names, shows error messages, and debates in the comments what it backs up.
2. [com.apple.sbd-Memory leak](https://forums.macrumors.com/threads/com-apple-sbd-memory-leak.1895535/) (MacRumors Forums): An old user report of heavy memory use, naming iCloud Keychain as the trigger.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss com.apple.sbd

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.sbd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.sbd%3A%20&process=com.apple.sbd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.sbd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.sbd.md)
