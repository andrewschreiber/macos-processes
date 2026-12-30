---
name: "locationaccessstored"
summary: "Probably stores location access information for the logged-in user, as part of Location Services. Apple does not describe it publicly."
summary_basis: inferred
path: "/usr/libexec/locationaccessstored"
kind: agent
launchd_labels: ["com.apple.locationaccessstored"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# locationaccessstored

Probably stores location access information for the logged-in user, as part of Location Services. Apple does not describe it publicly.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Location Services |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about locationaccessstored](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locationaccessstored%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locationaccessstored%3A%20&process=locationaccessstored) |

## What it does

This launchd agent offers one Mach service, com.apple.locationaccessstored.registration, links CoreLocation, LocationAccessStore and BackgroundSystemTasks, and has entitlements related to locationd, the Location Services daemon. An activity scheduler entitlement suggests it probably does some scheduled background work; what it records, and which apps or settings read that data, is not known yet.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.locationaccessstored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/locationaccessstored`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.locationaccessstored.registration`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.duet.activityscheduler.allow`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.status`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.locationaccessstored` (agent): `/System/Library/LaunchAgents/com.apple.locationaccessstored.plist`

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
- What it connects to
- Its files on disk

## Discuss locationaccessstored

Seen it use too much CPU, or know what is missing here? [Open an issue about locationaccessstored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locationaccessstored%3A%20&process=locationaccessstored) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locationaccessstored%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/locationaccessstored.md)
