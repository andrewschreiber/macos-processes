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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | iCloud, Apps that store or sync data with CloudKit |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ckdiscretionaryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ckdiscretionaryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ckdiscretionaryd%3A%20&process=ckdiscretionaryd) |

## What it does

The man page says it has no configuration options and should not be run by hand. It is a launchd agent for the logged-in user, with entitlements for the system's activity scheduler, and Apple's CKOperation documentation says discretionary operations are timed by battery level and other factors.

**History.** The man page, dated January 22, 2019, has the same date in macOS 27.3 and calls the scheduling legacy.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ckdiscretionaryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudKitDaemon.framework/Support/ckdiscretionaryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Low-priority CloudKit work from apps still using the legacy scheduling would probably be delayed or not run. (inferred)

## Why it gets busy

- Probably when apps have queued discretionary CloudKit operations and the system decides to run them. ([inferred](https://developer.apple.com/documentation/cloudkit/ckoperation.md))

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ckdiscretionaryd`.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.networkd.configure_connection_pool`

**Other:** `application-identifier`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.sandbox.profile:embedded`, `com.apple.usermanagerd.persona.background`, `com.apple.usermanagerd.persona.fetch`

</details>

## launchd jobs

- `com.apple.ckdiscretionaryd` (agent): `/System/Library/LaunchAgents/com.apple.ckdiscretionaryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ckdiscretionaryd

Seen it use too much CPU, or know what is missing here? [Open an issue about ckdiscretionaryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ckdiscretionaryd%3A%20&process=ckdiscretionaryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ckdiscretionaryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ckdiscretionaryd.md)
