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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | AirPods, Other audio accessories |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about accessorysensormgrd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessorysensormgrd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessorysensormgrd%3A%20&process=accessorysensormgrd) |

## What it does

This launchd agent runs as the logged-in user, offers the Mach service com.apple.AccessorySensorManager, takes no arguments and, per its man page, should not be launched manually. In August 2026, 9to5Mac and MacRumors reported code in macOS 26.7 prerelease builds that ties the similarly named AccessorySensorMgrd and AccessorySensorManager to unreleased AirPods with cameras.

**History.** Its man page, dated February 4, 2025, says it first appeared in macOS 16.0, released as macOS 26.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessorysensormgrd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/accessorysensormgrd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably features that need sensor data from AirPods or other audio accessories; Apple does not list them. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.AccessorySensorManager`.

## launchd jobs

- `com.apple.accessorysensormgrd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.accessorysensormgrd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Here's everything we learned about AirPods with cameras this week](https://9to5mac.com/?p=1065513) (9to5Mac, 2026-08-21): Describes image capture code for unreleased AirPods with cameras. Uses the daemon's name, but calls it a framework.
2. [Camera AirPods Code Reveals Image Capture Resolution, Status Light, Person Detection, and More](https://www.macrumors.com/2026/08/21/camera-airpods-code-reveals-hardware-details/) (MacRumors, 2026-08-21): Details the related AccessorySensorManager framework: capture modes, calibration and person detection. Not confirmed by Apple.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss accessorysensormgrd

Seen it use too much CPU, or know what is missing here? [Open an issue about accessorysensormgrd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessorysensormgrd%3A%20&process=accessorysensormgrd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessorysensormgrd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/accessorysensormgrd.md)
