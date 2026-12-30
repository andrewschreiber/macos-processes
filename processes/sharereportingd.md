---
name: "sharereportingd"
summary: "Probably a background agent that handles reports about shared iCloud content; Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/sharereportingd"
kind: agent
launchd_labels: ["com.apple.sharereportingd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sharereportingd

Probably a background agent that handles reports about shared iCloud content; Apple does not document it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about sharereportingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharereportingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharereportingd%3A%20&process=sharereportingd) |

## What it does

This per-user launchd agent offers one Mach service, com.apple.sharereportingd, can schedule background work, and links CoreAnalytics, Apple's analytics framework. What it reports, to whom, and which app calls it are not known.

**History.** A GitHub pull request for a third-party tool (OleksandrKrupko/mac-os-debloat, number 30) lists its launchd job as new in macOS 27.0, absent in macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sharereportingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sharereportingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 7, among them Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.sharereportingd`.
- **Network:** Probably Apple's iCloud servers, judging by its iCloud entitlements and CloudKit framework; what it sends or receives is not known.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`

**Other:** `application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.security.daemon-container`, `platform-application`

</details>

## launchd jobs

- `com.apple.sharereportingd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.sharereportingd.plist`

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

## Discuss sharereportingd

Seen it use too much CPU, or know what is missing here? [Open an issue about sharereportingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sharereportingd%3A%20&process=sharereportingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sharereportingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sharereportingd.md)
