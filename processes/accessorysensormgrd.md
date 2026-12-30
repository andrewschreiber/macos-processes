---
name: "accessorysensormgrd"
summary: "Schedules sensors in AirPods and other audio accessories, and processes their data with Exclave for what Apple calls intelligent features."
summary_basis: documented
path: "/System/Library/CoreServices/accessorysensormgrd"
kind: agent
launchd_labels: ["com.apple.accessorysensormgrd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# accessorysensormgrd

Schedules sensors in AirPods and other audio accessories, and processes their data with Exclave for what Apple calls intelligent features.

macOS 26, 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/accessorysensormgrd)

## Is accessorysensormgrd a virus?

The genuine accessorysensormgrd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessorysensormgrd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/accessorysensormgrd`.

## Can I disable accessorysensormgrd?

- Probably features that need sensor data from AirPods or other audio accessories; Apple does not list them. (inferred)

## What does accessorysensormgrd do?

This launchd agent runs as the logged-in user, offers the Mach service com.apple.AccessorySensorManager, takes no arguments and, per its man page, should not be launched manually. In August 2026, 9to5Mac and MacRumors reported code in macOS 26.7 prerelease builds that ties the similarly named AccessorySensorMgrd and AccessorySensorManager to unreleased AirPods with cameras.

**Starts.** On demand.

**Connected with.** AirPods, Other audio accessories.

**History.** Its man page, dated February 4, 2025, says it first appeared in macOS 16.0, released as macOS 26.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.AccessorySensorManager`.

## launchd jobs

- `com.apple.accessorysensormgrd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessorysensormgrd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Here's everything we learned about AirPods with cameras this week](https://9to5mac.com/?p=1065513) (9to5Mac, 2026-08-21): Describes image capture code for unreleased AirPods with cameras. Uses the daemon's name, but calls it a framework.
2. [Camera AirPods Code Reveals Image Capture Resolution, Status Light, Person Detection, and More](https://www.macrumors.com/2026/08/21/camera-airpods-code-reveals-hardware-details/) (MacRumors, 2026-08-21): Details the related AccessorySensorManager framework: capture modes, calibration and person detection. Not confirmed by Apple.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about accessorysensormgrd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessorysensormgrd%3A%20&process=accessorysensormgrd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessorysensormgrd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
