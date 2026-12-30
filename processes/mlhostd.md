---
name: "mlhostd"
summary: "Probably runs Apple's own machine learning background jobs as separate worker extensions, scheduled or push-triggered. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/mlhostd"
kind: agent
launchd_labels: ["com.apple.mlhostd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mlhostd

Probably runs Apple's own machine learning background jobs as separate worker extensions, scheduled or push-triggered. Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mlhostd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mlhostd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mlhostd%3A%20&process=mlhostd) |

## What it does

It is a launchd agent for the logged-in user, with a worker-host entitlement and ExtensionFoundation; a comparison of iOS 17 builds lists workers CloudWorker, SampleWorker and TelemetryWorker under com.apple.mlhost. One third-party script says, without evidence, that it loads the Apple Intelligence language model; we could not confirm this.

**History.** Not new in macOS 27: a September 2024 settings capture from a macOS 15 beta shows its daily job, and a comparison of iOS 17.5.1 with iOS 17.6 beta 1 lists it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mlhostd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mlhostd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5 MB |
| CPU time, idle desktop | 0.02 s in 30 minutes, 0.23 s in the first hour after startup |
| Wakeups, idle desktop | 12 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Probably a daily background job: a macOS 15 beta settings capture shows the scheduler timestamp com.apple.mlhostd.daily for the logged-in user. ([inferred](https://derrick.blog/2024/09/30/capturing-macos-settings-changes/))
- Probably an incoming Apple push message. Its launchd job registers the push service name com.apple.aps.mlhostd. (inferred)

## What it can reach

- **Entitlements:** 21, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.aps.mlhostd`, `com.apple.mlhostd.xpc`.
- **Network:** Probably Apple's push service and iCloud: it links ApplePushService, PushKit and CloudKit, and has push connection entitlements. No source we opened shows what it sends or receives.

<details><summary>All entitlements</summary>

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.aps-connection-initiate`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.mlhost.worker-host-entitlement`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.biome.pruner`, `com.apple.private.biome.writer`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.restricted-application-groups`, `com.apple.runningboard.process-state`, `com.apple.runningboard.terminateprocess`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.application-group-support`, `com.apple.security.ts.mobile-keybag-access`, `platform-application`

</details>

## launchd jobs

- `com.apple.mlhostd` (agent): `/System/Library/LaunchAgents/com.apple.mlhostd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss mlhostd

Seen it use too much CPU, or know what is missing here? [Open an issue about mlhostd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mlhostd%3A%20&process=mlhostd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mlhostd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mlhostd.md)
