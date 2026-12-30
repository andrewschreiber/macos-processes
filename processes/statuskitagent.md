---
name: "StatusKitAgent"
summary: "Sends and receives status updates for Apple's private StatusKit framework, which forensic research links to sharing Focus status with contacts."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/StatusKit.framework/StatusKitAgent"
kind: agent
launchd_labels: ["com.apple.StatusKitAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# StatusKitAgent

Sends and receives status updates for Apple's private StatusKit framework, which forensic research links to sharing Focus status with contacts.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Focus status sharing |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about StatusKitAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StatusKitAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StatusKitAgent%3A%20&process=StatusKitAgent) |

## What it does

It runs as the logged-in user, with separate launchd services for publishing statuses, subscribing to them and presence. Its man page says users should not launch it manually, and Apple does not say publicly which features use it.

**History.** The man page says it first appeared in macOS 12.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.StatusKitAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StatusKit.framework/StatusKitAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.14 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Sharing your Focus status and seeing contacts' statuses would probably stop updating. (inferred)

**Supported way to turn it off.** System Settings \> Focus \> Focus status \> turn off Share Focus status. No source says that this stops the process.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 28, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.StatusKit.local`, `com.apple.StatusKit.local.actor`, `com.apple.StatusKit.presence`.
- **Network:** Its launchd services and entitlements point to Apple's push notification service, iCloud (CloudKit) and identity and messaging service (IDS), probably for status updates and sharing keys. No source lists the exact hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.StatusKit`

**Kernel and hardware:** `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.ids.firewall`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.ids.remotecredentials`, `com.apple.private.ids.remoteurlconnection`, `com.apple.private.network.socket-delegate`

**Other:** `com.apple.CompanionLink`, `com.apple.PerfPowerServices.data-donation`, `com.apple.SystemConfiguration.SCPreferences-read-access`, `com.apple.application-identifier`, `com.apple.authkit.client.private`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.accounts.allaccounts`, `com.apple.private.application-service-browse`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.lockdownmode.read`, `com.apple.wifi.manager-access`

</details>

## Files

- `Library/StatusKit/database/`: Holds statuskit-\*.db files with sharing invitations, invited users and statuses. Documented from an iOS 17 iPhone; the Mac location is not confirmed. ([source](https://github.com/abrignoni/iLEAPP/pull/3017))
- `$TMPDIR/StatusKitAgent`: Per-app temporary folder. macOS protects it, so cleanup scripts get "Operation not permitted". ([source](https://github.com/kzarzycki/agent-skills/issues/4692))

## launchd jobs

- `com.apple.StatusKitAgent` (agent): `/System/Library/LaunchAgents/com.apple.StatusKitAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [StatusKit: Focus status sharing invitations, invited users and statuses](https://github.com/abrignoni/iLEAPP/pull/3017) (GitHub (iLEAPP), 2026-12-03): Shows which records the StatusKit databases keep on an iPhone, and what they cannot prove.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss StatusKitAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about StatusKitAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StatusKitAgent%3A%20&process=StatusKitAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StatusKitAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/statuskitagent.md)
