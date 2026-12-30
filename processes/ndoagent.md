---
name: "ndoagent"
summary: "Probably fetches and stores warranty and AppleCare coverage status for your Mac and related devices, and handles AppleCare notices."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/NewDeviceOutreach.framework/ndoagent"
kind: agent
launchd_labels: ["com.apple.ndoagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ndoagent

Probably fetches and stores warranty and AppleCare coverage status for your Mac and related devices, and handles AppleCare notices.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | AppleCare & Warranty in System Settings \> General, AppleCare coverage notices |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ndoagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ndoagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ndoagent%3A%20&process=ndoagent) |

## What it does

This per-user launchd agent sits inside Apple's private NewDeviceOutreach framework and has entitlements for Apple accounts, follow-up notices, Bluetooth and device identifiers. Apple has no man page for it, so its exact duties are not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ndoagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/NewDeviceOutreach.framework/ndoagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Warranty and AppleCare coverage in System Settings may be missing or outdated. ([reported](https://bytetally.app/en/process/ndoagent/))
- AppleCare push messages would probably not be handled, because this job registers the handler for them. (inferred)

## Why it gets busy

- An AppleCare push message arrives. (documented)
- An Apple Account is added, a Bluetooth device is paired, or the system language changes, according to one third-party page's review of the binary. ([reported](https://bytetally.app/en/process/ndoagent/))

## What it can reach

- **Entitlements:** 22, among them security controls (1), credentials and keys (2), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.applecare.push.handler`, `com.apple.ndoagent`.
- **Network:** Its launchd job and entitlements show that it uses the Apple Push Notification service. It probably also asks Apple servers for coverage data, but no source found names the hosts.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.sik.access`, `keychain-access-groups`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applemediaservices`, `com.apple.private.appstored`, `com.apple.private.canGetAppLinkInfo`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.followup`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Application Support/com.apple.NewDeviceOutreach/Warranty.plist`: Holds warranty data, including the coverage end date. Admins report it missing on some Macs. The folder matches the framework name, but no source confirms that ndoagent writes it. ([source](https://community.jamf.com/t5/jamf-pro/command-line-to-show-the-applecare-status-and-expirate-date-for/td-p/278804))

## launchd jobs

- `com.apple.ndoagent` (agent): `/System/Library/LaunchAgents/com.apple.ndoagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Command line to show the AppleCare status and expiration date for the Mac](https://community.jamf.com/t5/jamf-pro/command-line-to-show-the-applecare-status-and-expirate-date-for/td-p/278804) (Jamf Nation, 2022-11-29): Admins share a script that reads the coverage end date and discuss why the file is sometimes missing.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss ndoagent

Seen it use too much CPU, or know what is missing here? [Open an issue about ndoagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ndoagent%3A%20&process=ndoagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ndoagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ndoagent.md)
