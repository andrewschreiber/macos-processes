---
name: "proactiveeventtrackerd"
summary: "Once a day, converts usage counters logged by Apple's Proactive Siri features and uploads them for diagnostics and analytics."
summary_basis: documented
path: "/usr/libexec/proactiveeventtrackerd"
kind: agent
launchd_labels: ["com.apple.proactiveeventtrackerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# proactiveeventtrackerd

Once a day, converts usage counters logged by Apple's Proactive Siri features and uploads them for diagnostics and analytics.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about proactiveeventtrackerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22proactiveeventtrackerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=proactiveeventtrackerd%3A%20&process=proactiveeventtrackerd) |

## What it does

The counters reach it through a memory-mapped file written with the ProactiveEventTracker framework, and it uploads them as protobuf messages. It runs as a launchd agent for the logged-in user.

**History.** The man page is dated October 4, 2018. No source found says which macOS version first included the process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.proactiveeventtrackerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/proactiveeventtrackerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Proactive Siri metrics are probably not converted or uploaded. No source describes an effect that a user would see. (inferred)

## Why it gets busy

- The low-priority daily XPC activity starts the conversion and upload. (documented)

**Normal or not?** The man page describes a short, low-priority task started once a day, not a process that works all the time.

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.
- **Network:** Uploads aggregated metrics, according to its man page, which does not name the servers.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.feedbacklogger`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.system-groups`, `platform-application`, `seatbelt-profiles`

</details>

## Files

- `~/Library/Caches/com.apple.proactive.eventtracker`: Cache folder named in a published sandbox profile that appears to come from an iOS-family system, so the macOS location may differ. ([source](https://github.com/blacktop/yardens-sb-profs/blob/main/proactiveeventtrackerd.sb))

## launchd jobs

- `com.apple.proactiveeventtrackerd` (agent): `/System/Library/LaunchAgents/com.apple.proactiveeventtrackerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [yardens-sb-profs/proactiveeventtrackerd.sb](https://github.com/blacktop/yardens-sb-profs/blob/main/proactiveeventtrackerd.sb) (github.com): Sandbox profile showing which paths the process may use, apparently from an iOS-family system, not macOS.
2. [J's Entitlement DataBase](https://newosxbook.com/ent.php?osVer=MacOS15&ent=com.apple.proactive.eventtracker) (newosxbook.com): Lists the macOS 15 programs that hold the event tracker entitlement, including Mail and suggestd.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process

## Discuss proactiveeventtrackerd

Seen it use too much CPU, or know what is missing here? [Open an issue about proactiveeventtrackerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=proactiveeventtrackerd%3A%20&process=proactiveeventtrackerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22proactiveeventtrackerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/proactiveeventtrackerd.md)
