---
name: "CoreThreadCommissionerServiced"
summary: "Probably the helper behind Apple's ThreadNetwork framework, which appears to let apps store and read credentials for Thread smart home networks."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreThreadCommissionerService.framework/CoreThreadCommissionerServiced"
kind: agent
launchd_labels: ["com.apple.ThreadCommissionerService"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CoreThreadCommissionerServiced

Probably the helper behind Apple's ThreadNetwork framework, which appears to let apps store and read credentials for Thread smart home networks.

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/corethreadcommissionerserviced)

## Is CoreThreadCommissionerServiced a virus?

The genuine CoreThreadCommissionerServiced is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ThreadCommissionerService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreThreadCommissionerService.framework/CoreThreadCommissionerServiced`.

## Can I disable CoreThreadCommissionerServiced?

- Apps that use ThreadNetwork would probably fail to store or read Thread credentials, because they connect to this job's service. (inferred)

## What does CoreThreadCommissionerServiced do?

It runs as a launchd agent for the logged-in user and offers the Mach service com.apple.ThreadNetwork.xpc, to which developer error logs show the class THClient connecting. No Apple page found describes this process by name.

**Starts.** On demand.

**Connected with.** Thread smart home networks, Thread Border Routers, such as HomePod mini and Apple TV 4K, Apps that use the ThreadNetwork framework, iCloud Keychain.

**History.** Apple lists ThreadNetwork as available from macOS 14.0 and iOS 15.0, but no source found says when this process first appeared on the Mac.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 13, among them credentials and keys (1), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.ThreadNetwork.xpc`.
- **Network:** Its entitlements allow outgoing and incoming connections, multicast, and local service browsing, probably to find Thread Border Routers on the local network. No source found confirms its actual connections.

<details><summary>All 13 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.networking.multicast`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.private.application-service-browse`
- `com.apple.private.ckks`
- `com.apple.private.corewifi`
- `com.apple.private.corewifi-xpc`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.runningboard.assertions.webkit`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.wifi.manager-access`
- `platform-application`

</details>

## launchd jobs

- `com.apple.ThreadCommissionerService` (agent): `/System/Library/LaunchAgents/com.apple.ThreadCommissionerService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [How to test application using Thread networking on MacOS?](https://developer.apple.com/forums/thread/776089) (Apple Developer Forums, 2025): Shows the error a Mac developer got when the connection to this service was interrupted.
2. [Thread Network API not working](https://developer.apple.com/forums/thread/775559) (Apple Developer Forums, 2025): Shows error 4099, where the connection to this service was invalidated.
3. [THClient "storeCredentials" error: "Can not store frozen credentials"](https://developer.apple.com/forums/thread/765080) (Apple Developer Forums, 2024-09): Covers a credential storage error and one user's workaround: deleting saved Thread credentials in Keychain Access.
4. [Managing Thread network credentials](https://developer.apple.com/documentation/threadnetwork/managing-thread-network-credentials.md) (Apple Developer Documentation): Apple explains where Thread credentials are kept and when an app needs a person's consent to read them.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about CoreThreadCommissionerServiced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CoreThreadCommissionerServiced%3A%20&process=CoreThreadCommissionerServiced) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CoreThreadCommissionerServiced%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
