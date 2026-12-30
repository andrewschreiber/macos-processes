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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/geodmachservicebridge)

## Is geodMachServiceBridge a virus?

The genuine geodMachServiceBridge is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.geodMachServiceBridge"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GeoServices.framework/geodMachServiceBridge`.

## Can I disable geodMachServiceBridge?

- Probably, macOS could not reclaim GeoServices cache space through this service when the disk runs low. (inferred)

## What does geodMachServiceBridge do?

This per-user launchd agent in the private GeoServices framework offers the Mach service com.apple.geod.cachedelete and links the CacheDelete framework. Its only entitlement, com.apple.geoservices.shrinkdb.force, suggests it can request that a GeoServices database be shrunk; Apple has no man page for it, and our searches found no public explanation.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.
- **Mach services:** `com.apple.geod.cachedelete`.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.geoservices.shrinkdb.force`

</details>

## launchd jobs

- `com.apple.geodMachServiceBridge` (agent): `/System/Library/LaunchAgents/com.apple.geodMachServiceBridge.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about geodMachServiceBridge](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=geodMachServiceBridge%3A%20&process=geodMachServiceBridge) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22geodMachServiceBridge%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
