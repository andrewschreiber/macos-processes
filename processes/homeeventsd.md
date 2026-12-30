---
name: "homeeventsd"
summary: "Probably handles Apple Home (HomeKit) event data and syncs it through iCloud. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/HomeKitEvents.framework/Support/homeeventsd"
kind: agent
launchd_labels: ["com.apple.homeeventsd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# homeeventsd

Probably handles Apple Home (HomeKit) event data and syncs it through iCloud. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Home app (inferred) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about homeeventsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22homeeventsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=homeeventsd%3A%20&process=homeeventsd) |

## What it does

This launchd agent runs as the logged-in user, is kept alive, ships in Apple's private HomeKitEvents framework, and offers the Mach service com.apple.homekitevents.xpc. It links Core Data and has an entitlement for protected HomeKit storage, which suggests a local event store, but no source found says which Home features use it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.homeeventsd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/HomeKitEvents.framework/Support/homeeventsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 17, among them private user data (1), protected system storage (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.homekitevents.xpc`.
- **Network:** Probably connects to Apple's iCloud servers, inferred from its CloudKit entitlements and linked framework; the exact data and hosts are not known.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.HomeKit`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.security.ts.cloudkit-client`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.checked-allocations.soft-mode`, `com.apple.security.ts.tmpdir`, `platform-application`

</details>

## launchd jobs

- `com.apple.homeeventsd` (agent): `/System/Library/LaunchAgents/com.apple.homeeventsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss homeeventsd

Seen it use too much CPU, or know what is missing here? [Open an issue about homeeventsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=homeeventsd%3A%20&process=homeeventsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22homeeventsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/homeeventsd.md)
