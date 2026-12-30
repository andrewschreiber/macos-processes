---
name: "mediaremoteagent"
summary: "Probably a per-user helper for MediaRemote, Apple's private Now Playing and playback control framework; also appears able to request Live Activities."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MediaRemote.framework/Support/mediaremoteagent"
kind: agent
launchd_labels: ["com.apple.mediaremoteagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mediaremoteagent

Probably a per-user helper for MediaRemote, Apple's private Now Playing and playback control framework; also appears able to request Live Activities.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Now Playing, Media playback controls |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mediaremoteagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaremoteagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaremoteagent%3A%20&process=mediaremoteagent) |

## What it does

launchd keeps this launch agent alive; one third-party article calls it a smaller companion to the system daemon mediaremoted, in the same folder. Its entitlements cover media control and private ActivityKit and SessionKit requests, so it probably presents media sessions as Live Activities, but Apple has no man page for it and no source found describes its exact job.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mediaremoteagent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaRemote.framework/Support/mediaremoteagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 9. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.mediacontrol.client`, `com.apple.private.activitykit.ephemeralActivityRequester`, `com.apple.private.activitykit.unboundedActivityRequester`, `com.apple.private.sessionkit.custom-platter-target`, `com.apple.private.sessionkit.permitMultipleProcessInputs`, `com.apple.private.sessionkit.sessionRequest`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mediaremoteagent` (agent): `/System/Library/LaunchAgents/com.apple.mediaremoteagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mediaremoted on Mac: MediaRemote Explained, Is It Safe?](https://www.netmute.com/blog/what-is-mediaremoted-mac) (netmute.com, 2026-12-06): Covers mediaremoted, with signing and network checks on macOS 26.6; the publisher sells a Mac firewall.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mediaremoteagent

Seen it use too much CPU, or know what is missing here? [Open an issue about mediaremoteagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mediaremoteagent%3A%20&process=mediaremoteagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mediaremoteagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mediaremoteagent.md)
