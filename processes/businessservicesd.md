---
name: "businessservicesd"
summary: "Probably fetches and stores details about businesses, such as those you chat with through Messages for Business. Undocumented by Apple."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/BusinessChatService.framework/businessservicesd"
kind: agent
launchd_labels: ["com.apple.businessservicesd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# businessservicesd

Probably fetches and stores details about businesses, such as those you chat with through Messages for Business. Undocumented by Apple.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Messages for Business (inferred from the framework name) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about businessservicesd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22businessservicesd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=businessservicesd%3A%20&process=businessservicesd) |

## What it does

This launchd agent runs as the logged-in user from Apple's private BusinessChatService framework. Its entitlements cover business metadata, CloudKit system services, Apple identity service (IDS) registration and scheduled background activity, which suggests it looks up business information for other system parts, but no source found confirms the exact job.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.businessservicesd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BusinessChatService.framework/businessservicesd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 20, among them private user data (1), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.businessservicesd`.
- **Network:** Probably connects to Apple's iCloud servers, judging by its CloudKit entitlements and linked framework; no source found lists the hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.registration`, `com.apple.private.network.socket-delegate`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.application-identifier`, `com.apple.businessservicesd.businessmetadata`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.ciphermld.allow`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `com.apple.security.exception.mach-lookup.global-name`, `platform-application`

</details>

## launchd jobs

- `com.apple.businessservicesd` (agent): `/System/Library/LaunchAgents/com.apple.businessservicesd.plist`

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

## Discuss businessservicesd

Seen it use too much CPU, or know what is missing here? [Open an issue about businessservicesd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=businessservicesd%3A%20&process=businessservicesd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22businessservicesd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/businessservicesd.md)
