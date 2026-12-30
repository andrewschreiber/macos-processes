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

macOS 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/locationaccessstored)

## Is locationaccessstored a virus?

The genuine locationaccessstored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.locationaccessstored"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/locationaccessstored`.

## What does locationaccessstored do?

This launchd agent offers one Mach service, com.apple.locationaccessstored.registration, links CoreLocation, LocationAccessStore and BackgroundSystemTasks, and has entitlements related to locationd, the Location Services daemon. An activity scheduler entitlement suggests it probably does some scheduled background work; what it records, and which apps or settings read that data, is not known yet.

**Starts.** On demand.

**Connected with.** Location Services.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.locationaccessstored.registration`.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.duet.activityscheduler.allow`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.status`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.locationaccessstored` (agent): `/System/Library/LaunchAgents/com.apple.locationaccessstored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about locationaccessstored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locationaccessstored%3A%20&process=locationaccessstored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locationaccessstored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
