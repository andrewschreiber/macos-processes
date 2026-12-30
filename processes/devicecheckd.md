---
name: "devicecheckd"
summary: "Handles DeviceCheck and App Attest requests, which let an app prove to its server that it is genuine."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/DeviceCheckInternal.framework/devicecheckd"
kind: agent
launchd_labels: ["com.apple.devicecheckd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# devicecheckd

Handles DeviceCheck and App Attest requests, which let an app prove to its server that it is genuine.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | App Attest in third-party Mac apps, DeviceCheck device tokens, Fraud and tampering checks made by an app's server |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about devicecheckd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22devicecheckd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=devicecheckd%3A%20&process=devicecheckd) |

## What it does

It runs as an agent for the logged-in user and offers the Mach service com.apple.devicecheckd. Logs posted by a developer on macOS 27 show it checking whether a client may use App Attest and refusing clients that are not eligible. In App Attest, an app creates a key in the Secure Enclave, Apple certifies the key, and the app signs requests to its server with it. DeviceCheck also gives apps a token that their server uses to read and set two bits of data per device.

**History.** Apple lists the DeviceCheck framework for macOS 10.15 and later, and the App Attest class for macOS 11 and later. In June 2026 an Apple engineer said App Attest on macOS 27 works only in full Mac apps in a user context.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicecheckd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceCheckInternal.framework/devicecheckd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps would probably be unable to use App Attest keys or get DeviceCheck tokens, and their servers might then refuse sensitive or premium content. ([inferred](https://developer.apple.com/documentation/devicecheck.md))

## Why it gets busy

- An app creates an App Attest key and asks Apple's remote server to certify it. That this process does the work is inferred. ([inferred](https://developer.apple.com/documentation/devicecheck/establishing-your-app-s-integrity.md))

**Normal or not?** An Apple engineer says log items like \\"Client connection is ineligible\\" are internal diagnostic logging. That thread involved App Attest calls from a daemon, a system extension and an app on an early macOS 27 beta.

## What you can do

- For developers: if isSupported returns false on macOS 27, call App Attest from a full Mac app in a user context. An Apple engineer said in June 2026 that daemons, system extensions and other non-app processes are not supported. **Risk:** The app may need a redesign; the statement dates from the beta and may have changed. ([documented](https://developer.apple.com/forums/thread/836329))
- On a filtered network, if attestation fails, check that Macs can reach \*.appattest.apple.com on TCP port 443, which Apple lists for app validation and managed device attestation. **Risk:** Opens an outbound firewall connection to Apple hosts. ([inferred](https://support.apple.com/en-us/HT210060))

## What it can reach

- **Entitlements:** 23, among them security controls (1), credentials and keys (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.devicecheckd`.
- **Network:** App Attest contacts an Apple server to certify a new key; Apple lists \*.appattest.apple.com on TCP port 443. No source found confirms that this process makes the connection itself.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Other:** `application-identifier`, `com.apple.appattest.spi`, `com.apple.duet.activityscheduler.allow`, `com.apple.mkb.usersession.info`, `com.apple.mobileactivationd.bridge`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.eda`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.system-groups`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.devicecheckd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.devicecheckd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [DCAppAttestService.isSupported always returns false on macOS 27](https://developer.apple.com/forums/thread/836329) (Apple Developer Forums, 2026): Real devicecheckd log lines and an Apple engineer's answer on which processes can use App Attest.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss devicecheckd

Seen it use too much CPU, or know what is missing here? [Open an issue about devicecheckd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=devicecheckd%3A%20&process=devicecheckd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22devicecheckd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/devicecheckd.md)
