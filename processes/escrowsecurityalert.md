---
name: "EscrowSecurityAlert"
summary: "Probably shows alerts when your iCloud Keychain recovery (escrow) record needs attention, such as creating a new security code."
summary_basis: inferred
path: "/System/Library/CoreServices/EscrowSecurityAlert.app/Contents/MacOS/EscrowSecurityAlert"
kind: agent
launchd_labels: ["com.apple.EscrowSecurityAlert"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# EscrowSecurityAlert

Probably shows alerts when your iCloud Keychain recovery (escrow) record needs attention, such as creating a new security code.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud Keychain, Passwords, Apple Account, iCloud settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about EscrowSecurityAlert](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22EscrowSecurityAlert%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=EscrowSecurityAlert%3A%20&process=EscrowSecurityAlert) |

## What it does

launchd runs this Apple app as an agent for the logged-in user, with entitlements for iCloud Keychain, secure backup and system notifications. Alert text posted from an older version asks for a new iCloud security code after a change on Apple's keychain servers, or after too many wrong codes on another device.

**History.** Forum users reported it in a default OS X Mavericks install, and an older post places it inside CloudServices.framework. In macOS 27.3 it is in /System/Library/CoreServices.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.EscrowSecurityAlert"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/EscrowSecurityAlert.app/Contents/MacOS/EscrowSecurityAlert`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Alerts about a lost or outdated recovery record may not appear, so the user may not know to set up recovery again. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Passwords \> Sync this Mac (Passwords & Keychain in macOS Sonoma or earlier) turns off iCloud Keychain on this Mac. No source confirms that it also stops this process.

## What you can do

- If an alert asks for a new iCloud security code, read each button first. An older version offered both Create New Code and Reset & Turn Off Keychain. **Risk:** Reset turns off iCloud Keychain, and passwords that exist only in iCloud could be lost. Current macOS wording may differ. ([reported](https://web.archive.org/web/20261116231547/https://discussions.apple.com/thread/5500091), not rechecked)

## What it can reach

- **Entitlements:** 10, among them protected system storage (1), credentials and keys (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SFAnalytics`

**Credentials and keys:** `keychain-cloud-circle`

**Other:** `com.apple.cdp.utility`, `com.apple.cdp.walrus`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.notificationcenter-system`, `com.apple.private.octagon`, `com.apple.securebackupd.access`, `com.apple.springboard.opensensitiveurl`

</details>

## Management profile keys

- `allowCloudKeychainSync`: In the com.apple.applicationaccess payload, false disables iCloud Keychain sync (macOS 10.12 or later). Apple marks its use on unsupervised devices and with Managed Apple Accounts as deprecated. It does not name this process. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.EscrowSecurityAlert` (agent): `/System/Library/LaunchAgents/com.apple.EscrowSecurityAlert.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Escrow security for iCloud Keychain](https://support.apple.com/en-gb/guide/security-pdf/sec3e341e75d/web) (Apple Platform Security): Explains escrow records, the 10-attempt limit and the message about a lost record. It does not name the process.
2. [What is Escrow Security Alert.app?](https://web.archive.org/web/20261116231547/https://discussions.apple.com/thread/5500091) (Apple Community, archived copy): Gives an older version's alert text and former path. The link may redirect to Apple Support.
3. [EscrowSecurityAlert on Activity Monitor?](https://forums.macrumors.com/threads/escrowsecurityalert-on-activity-monitor.1702887/) (MacRumors Forums): Mavericks-era users conclude that it comes from Apple.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss EscrowSecurityAlert

Seen it use too much CPU, or know what is missing here? [Open an issue about EscrowSecurityAlert](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=EscrowSecurityAlert%3A%20&process=EscrowSecurityAlert) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22EscrowSecurityAlert%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/escrowsecurityalert.md)
