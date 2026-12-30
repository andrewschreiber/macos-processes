---
name: "geodMachServiceBridge"
summary: "Probably lets macOS storage cleanup ask GeoServices, Apple's map and location framework, to shrink its cached data when space is needed."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/GeoServices.framework/geodMachServiceBridge"
kind: agent
launchd_labels: ["com.apple.geodMachServiceBridge"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# geodMachServiceBridge

Probably lets macOS storage cleanup ask GeoServices, Apple's map and location framework, to shrink its cached data when space is needed.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about geodMachServiceBridge](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22geodMachServiceBridge%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=geodMachServiceBridge%3A%20&process=geodMachServiceBridge) |

## What it does

This per-user launchd agent in the private GeoServices framework offers the Mach service com.apple.geod.cachedelete and links the CacheDelete framework. Its only entitlement, com.apple.geoservices.shrinkdb.force, suggests it can request that a GeoServices database be shrunk; Apple has no man page for it, and our searches found no public explanation.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.geodMachServiceBridge"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GeoServices.framework/geodMachServiceBridge`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, macOS could not reclaim GeoServices cache space through this service when the disk runs low. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.geod.cachedelete`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.geoservices.shrinkdb.force`

</details>

## launchd jobs

- `com.apple.geodMachServiceBridge` (agent): `/System/Library/LaunchAgents/com.apple.geodMachServiceBridge.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss geodMachServiceBridge

Seen it use too much CPU, or know what is missing here? [Open an issue about geodMachServiceBridge](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=geodMachServiceBridge%3A%20&process=geodMachServiceBridge) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22geodMachServiceBridge%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/geodmachservicebridge.md)
