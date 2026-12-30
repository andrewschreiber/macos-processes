---
name: "coredatad"
summary: "Handles iCloud (CloudKit) syncing for apps that store data with Apple's Core Data framework."
summary_basis: documented
path: "/usr/libexec/coredatad"
kind: agent
launchd_labels: ["com.apple.coredatad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# coredatad

Handles iCloud (CloudKit) syncing for apps that store data with Apple's Core Data framework.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud sync in apps built with Core Data and CloudKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about coredatad](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coredatad%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coredatad%3A%20&process=coredatad) |

## What it does

A launchd agent for the logged-in user, it offers the Mach service com.apple.coredatad.cloudkit, and its man page says users should not launch it manually. Apple's technote on this kind of sync does not name coredatad, but names dasd (timing), apsd (push notifications) and cloudd (data transfer) as involved.

**History.** First appeared in macOS 10.15 and iOS 13, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.coredatad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/coredatad`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably iCloud sync stalls for clients that rely on coredatad to schedule CloudKit operations. No source lists these apps. (inferred)

## Why it gets busy

- Probably when a client of NSPersistentCloudKitContainer has many changes to sync. Apple says this API exports every local store change to CloudKit, but not how much of that work coredatad does. ([inferred](https://developer.apple.com/documentation/technotes/tn3164-debugging-the-synchronization-of-nspersistentcloudkitcontainer.md))

**Normal or not?** Late sync alone does not prove a fault: Apple says the system most likely deferred it on purpose. Rate limit throttles can last for hours, then clear on their own.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 17, among them private user data (1), protected system storage (2), Network and iCloud (8). They show what it may do, not what it does.
- **Mach services:** `com.apple.coredatad.cloudkit`.
- **Network:** It works with Apple's CloudKit service and has entitlements for Apple push notifications. Apple says the sync API it serves relies on cloudd to move data, so traffic probably appears under cloudd. No source lists hosts for coredatad itself.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.storage.CoreRoutine`, `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.systemService`, `com.apple.security.ts.cloudkit-client`

**Other:** `com.apple.application-identifier`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-write`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.coredatad` (agent): `/System/Library/LaunchAgents/com.apple.coredatad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [TN3163: Understanding the synchronization of NSPersistentCloudKitContainer](https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer.md) (Apple Developer, 2024-02-28): Shows how to trace sync steps in the logs and spot system throttles. Does not name coredatad.
2. [TN3164: Debugging the synchronization of NSPersistentCloudKitContainer](https://developer.apple.com/documentation/technotes/tn3164-debugging-the-synchronization-of-nspersistentcloudkitcontainer.md) (Apple Developer, 2024-02-20): Explains common sync errors, CloudKit limits and developer fixes. Does not name coredatad.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- Its files on disk

## Discuss coredatad

Seen it use too much CPU, or know what is missing here? [Open an issue about coredatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=coredatad%3A%20&process=coredatad) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22coredatad%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/coredatad.md)
