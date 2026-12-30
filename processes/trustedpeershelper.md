---
name: "TrustedPeersHelper"
summary: "Tracks which of your devices trust each other for iCloud Keychain, and handles devices joining, leaving or recovering that group."
summary_basis: documented
path: "/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/TrustedPeersHelper.xpc/Contents/MacOS/TrustedPeersHelper"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TrustedPeersHelper

Tracks which of your devices trust each other for iCloud Keychain, and handles devices joining, leaving or recovering that group.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | iCloud Keychain, Passwords app sync, Apple Account trusted devices, Keychain recovery |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about TrustedPeersHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TrustedPeersHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TrustedPeersHelper%3A%20&process=TrustedPeersHelper) |

## What it does

This XPC service in Apple's Security framework works for Octagon, the trust system behind iCloud Keychain, and also vouches for devices, manages recovery keys and checks trust health. Clients need a private Apple entitlement to talk to it.

**History.** AppleToolBox reports that it first appeared in macOS Catalina (10.15).

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TrustedPeersHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Security.framework/Versions/A/XPCServices/TrustedPeersHelper.xpc/Contents/MacOS/TrustedPeersHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac probably cannot join or confirm the trusted group, so iCloud Keychain sync of passwords and passkeys can stall. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/keychain/TrustedPeersHelper/TrustedPeersHelperProtocol.h))
- With a corrupt trust database, one user's Mac was stuck outside the trust circle and iCloud Keychain needed repair. ([reported](https://github.com/jsamuel1/dot-files/pull/7))

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Passwords (Passwords & Keychain on macOS Sonoma or earlier) \> Sync this Mac turns off iCloud Keychain sync. No source says that it stops this process completely.

## Why it gets busy

- A damaged trust database: one Catalina user blamed it for sustained high CPU use, which stopped after moving the database away and resetting trust. ([reported](https://www.waldonell.com/thoughts/articles/did-i-just-fix-my-apple-watch-5-battery-life-issue))
- Devices joining or leaving the trusted group probably cause short bursts of work and network traffic. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/keychain/TrustedPeersHelper/TrustedPeersHelperProtocol.h))

**Normal or not?** In one documented repair case, the process logged the SQLite error \\"database disk image is malformed\\" and otctl reported \\"State: Error\\", then \\"State: Ready\\" after the repair.

## What you can do

- On Catalina, one user moved the TrustedPeersHelper .db, .db-shm and .db-wal files out of ~/Library/Keychains/\<UUID\>/, ran tpctl reset in Terminal, restarted, and signed in to iCloud again. **Risk:** Resets iCloud Keychain trust, so your devices may ask you to sign in again. Move the files to a backup, do not delete them. Not an Apple procedure, not confirmed on current macOS. ([reported](https://www.waldonell.com/thoughts/articles/did-i-just-fix-my-apple-watch-5-battery-life-issue))
- If the log says the database is malformed, a second copy can exist in a protected system container. One user had to remove both from Recovery, because the old copy was migrated again at boot. **Risk:** Deleting the wrong files can lose keychain data. A review on that page warns that the script may delete files after a failed backup. Tested on only one Mac. ([reported](https://github.com/jsamuel1/dot-files/pull/7))

## What it can reach

- **Entitlements:** 33, among them protected system storage (1), credentials and keys (1), Network and iCloud (13). They show what it may do, not what it does.
- **Network:** It syncs trusted group changes with Apple's Cuttlefish service, backed by a CloudKit container named com.apple.security.keychain. Its entitlements include Apple push notifications.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Keychains`

**Credentials and keys:** `keychain-access-groups`

**Network and iCloud:** `aps-environment`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.cloudkit.allowUnverifiedAccount`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.customAccounts`, `com.apple.private.cloudkit.prefix`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.supportservice`, `com.apple.private.cloudkit.systemService`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.accounts.idms.fullaccess`, `com.apple.application-identifier`, `com.apple.private.octagon`, `com.apple.private.security.protected-system-container`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.ts.tmpdir`, `com.apple.springboard.openurlinbackground`, `com.apple.symptom_diagnostics.report`, `com.apple.usermanagerd.persona.fetch`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Keychains/<UUID>/com.apple.security.keychain-defaultContext.TrustedPeersHelper.db`: Trust database on Catalina, alongside .db-shm and .db-wal files. ([source](https://appletoolbox.com/this-icloud-keychain-feature-could-be-draining-the-battery-on-all-your-devices-heres-how-to-fix-it/))
- `/private/var/containers/Data/ProtectedSystem/<UUID>/Data/`: Protected container with a copy of the trust database, according to one user. System Integrity Protection can block even root. ([source](https://github.com/jsamuel1/dot-files/pull/7))

## Management profile keys

- `allowCloudKeychainSync`: In the com.apple.applicationaccess payload, false disables iCloud Keychain synchronization. macOS 10.12 and later. Apple marks its use on unsupervised devices and with Managed Apple Accounts as deprecated. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Add scripts to repair iCloud Keychain trust after Octagon DB corruption](https://github.com/jsamuel1/dot-files/pull/7) (GitHub, 2026-12-01): Log messages and database locations from a recent corruption case. Read the review warning about failed backups first.
2. [TrustedPeersHelperProtocol.h](https://raw.githubusercontent.com/apple-oss-distributions/Security/main/keychain/TrustedPeersHelper/TrustedPeersHelperProtocol.h) (Apple open source (GitHub)): Apple's own commented list of every operation the service offers.
3. [This iCloud Keychain feature could be draining the battery on all your devices. Here's how to fix it](https://appletoolbox.com/this-icloud-keychain-feature-could-be-draining-the-battery-on-all-your-devices-heres-how-to-fix-it/) (AppleToolBox, 2020-03-04): Full order of steps for several devices. It deletes the database without a backup, so make one first.
4. [Did I Just Fix my Apple Watch 5 Battery Life Issue?](https://www.waldonell.com/thoughts/articles/did-i-just-fix-my-apple-watch-5-battery-life-issue) (waldonell.com, 2019-12-15): CPU and battery measurements before and after a trust reset on Catalina, with later follow-ups.

## Not known yet

- Result of removing it

## Discuss TrustedPeersHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about TrustedPeersHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TrustedPeersHelper%3A%20&process=TrustedPeersHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TrustedPeersHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/trustedpeershelper.md)
