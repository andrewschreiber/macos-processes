---
name: "ckdiscretionaryd"
summary: "Schedules legacy discretionary CloudKit operations: iCloud database work from apps that the system can run when it chooses."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CloudKitDaemon.framework/Support/ckdiscretionaryd"
kind: agent
launchd_labels: ["com.apple.ckdiscretionaryd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ckdiscretionaryd

Schedules legacy discretionary CloudKit operations: iCloud database work from apps that the system can run when it chooses.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/ckdiscretionaryd)

## Why it gets busy

- Probably when apps have queued discretionary CloudKit operations and the system decides to run them. ([developer.apple.com](https://developer.apple.com/documentation/cloudkit/ckoperation.md), inferred)

## Is ckdiscretionaryd a virus?

The genuine ckdiscretionaryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ckdiscretionaryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudKitDaemon.framework/Support/ckdiscretionaryd`.

## Can I disable ckdiscretionaryd?

- Low-priority CloudKit work from apps still using the legacy scheduling would probably be delayed or not run. (inferred)

## What does ckdiscretionaryd do?

The man page says it has no configuration options and should not be run by hand. It is a launchd agent for the logged-in user, with entitlements for the system's activity scheduler, and Apple's CKOperation documentation says discretionary operations are timed by battery level and other factors.

**Starts.** On demand.

**Connected with.** iCloud, Apps that store or sync data with CloudKit.

**History.** The man page, dated January 22, 2019, has the same date in macOS 27.3 and calls the scheduling legacy.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ckdiscretionaryd`.

<details><summary>All 7 entitlements</summary>

**Network and iCloud**

- `com.apple.networkd.configure_connection_pool`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.usermanagerd.persona.background`
- `com.apple.usermanagerd.persona.fetch`

</details>

## launchd jobs

- `com.apple.ckdiscretionaryd` (agent): `/System/Library/LaunchAgents/com.apple.ckdiscretionaryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ckdiscretionaryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ckdiscretionaryd%3A%20&process=ckdiscretionaryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ckdiscretionaryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
