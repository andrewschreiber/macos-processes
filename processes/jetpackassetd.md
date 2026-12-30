---
name: "jetpackassetd"
summary: "Probably fetches and updates downloadable asset packages (\"jet packs\") for Apple apps built on the private JetCore and media services frameworks."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/JetCore.framework/Support/jetpackassetd"
kind: agent
launchd_labels: ["com.apple.jetpackassetd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# jetpackassetd

Probably fetches and updates downloadable asset packages ("jet packs") for Apple apps built on the private JetCore and media services frameworks.

macOS 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/jetpackassetd)

## Is jetpackassetd a virus?

The genuine jetpackassetd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.jetpackassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/JetCore.framework/Support/jetpackassetd`.

## What does jetpackassetd do?

launchd runs it from the JetCore framework as an agent for the logged-in user, and it offers an XPC service to other processes. It links Apple's media services and push frameworks, its entitlements include iCloud account access, and it has no man page or public description of its exact job that searches could find.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0.03 s in 30 minutes, 0.26 s in the first hour after startup |
| Wakeups, idle desktop | 265 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 20, among them credentials and keys (1), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.jetpackassetd`, `com.apple.jetpackassetd.xpc`.
- **Network:** Its entitlements allow outgoing connections, and its launchd job registers a Mach service for Apple Push Notification service. Its servers and downloads are not publicly documented.

<details><summary>All 20 entitlements</summary>

**Credentials and keys**

- `keychain-access-groups`

**Network and iCloud**

- `com.apple.developer.aps-environment`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.icloud-account-access`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `application-identifier`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.private.applemediaservices`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sqlite.sqlite-encryption`
- `com.apple.runningboard.jetengine`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.symptom_analytics.query`
- `fairplay-client`

</details>

## launchd jobs

- `com.apple.jetpackassetd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.jetpackassetd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about jetpackassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=jetpackassetd%3A%20&process=jetpackassetd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22jetpackassetd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
