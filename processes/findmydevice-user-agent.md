---
name: "findmydevice-user-agent"
summary: "The per-user background agent for Find My Mac, run in the logged-in user's session."
summary_basis: documented
path: "/usr/libexec/findmydevice-user-agent"
kind: agent
launchd_labels: ["com.apple.icloud.findmydeviced.findmydevice-user-agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# findmydevice-user-agent

The per-user background agent for Find My Mac, run in the logged-in user's session.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Find My Mac, Find My app |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about findmydevice-user-agent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmydevice-user-agent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmydevice-user-agent%3A%20&process=findmydevice-user-agent) |

## What it does

Its man page says it has no configuration options and that users should not run it manually. Its entitlements cover findmydeviced and searchpartyd beacon, pairing and sharing services, so it probably links the user's session to those daemons; it also links Bluetooth, CloudKit and Apple Push Notification frameworks.

**History.** Its man page is dated January 11, 2014. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloud.findmydeviced.findmydevice-user-agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/findmydevice-user-agent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.19 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the parts of Find My Mac that need the user's session; no source found lists the exact functions. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All (next to Saved to iCloud) \> Find My Mac \> Turn Off (macOS 15 or later). This also removes Activation Lock. Apple does not say whether this agent then stops running.

## Why it gets busy

- Probably wakes when a Find My push message arrives; one of its launchd Mach services is a Find My push endpoint. (inferred)
- Probably active during a Bluetooth finding session. One of its launchd Mach services is named btfindingsession. (inferred)

## What it can reach

- **Entitlements:** 41, among them credentials and keys (4), Network and iCloud (20). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.findmydeviced.com.apple.findmy.localfindable`, `com.apple.findmydeviced.btfindingsession`, `com.apple.icloud.findmydeviced.findmydevice-user-agent`, `com.apple.icloud.findmydeviced.localfindable`, `com.apple.icloud.findmydeviced.localfindable.searchparty`.
- **Network:** Its entitlements allow outgoing connections, Apple push notifications and CloudKit, probably to reach Apple's push and iCloud servers for Find My. No source found lists its exact hosts.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `aps-connection-initiate`, `aps-environment`, `com.apple.developer.icloud-services`, `com.apple.icloud.FindMyDevice.FindMyDeviceSharedConfigurationXPCService.access`, `com.apple.icloud.findmydeviced.access`, `com.apple.icloud.findmydeviced.ua-services.access`, `com.apple.icloud.searchparty.beaconManager.deviceManageraccess`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.icloud.searchpartyd.beaconmanager.simplebeacon`, `com.apple.icloud.searchpartyd.beaconsharing.access`, `com.apple.icloud.searchpartyd.ownersession`, `com.apple.icloud.searchpartyd.pairingmanager`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.TVRemoteCore`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.private`, `com.apple.bluetooth.system`, `com.apple.chronoservices`, `com.apple.locationd.effective_bundle`, `com.apple.private.CoreAuthentication.SPI`, `com.apple.private.accounts.allaccounts`, `com.apple.private.ckks`, `com.apple.private.octagon`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.tvremote.findmy`, `com.apple.security.application-groups`, `com.apple.timed`, `platform-application`

</details>

## Files

- `/System/Library/LaunchAgents/com.apple.icloud.findmydeviced.findmydevice-user-agent.plist`: The launchd job file for this agent, part of macOS, not user data. ([source](https://gist.github.com/dmattera/883a4457b67534df795cdd0fa1651a26))

## Management profile keys

- `allowFindMyDevice (com.apple.applicationaccess)`: If false, disables Find My Device in the Find My app (macOS 10.15 or later). Apple does not say that it stops this agent. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.icloud.findmydeviced.findmydevice-user-agent` (agent): `/System/Library/LaunchAgents/com.apple.icloud.findmydeviced.findmydevice-user-agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss findmydevice-user-agent

Seen it use too much CPU, or know what is missing here? [Open an issue about findmydevice-user-agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=findmydevice-user-agent%3A%20&process=findmydevice-user-agent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22findmydevice-user-agent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmydevice-user-agent.md)
