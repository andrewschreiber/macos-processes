---
name: "contextstored"
summary: "Probably tracks the Mac's current state, such as user activity and location, for CoreDuet, a private Apple framework for system services."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreDuetContext.framework/Resources/contextstored"
kind: daemon
launchd_labels: ["com.apple.contextstored"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# contextstored

Probably tracks the Mac's current state, such as user activity and location, for CoreDuet, a private Apple framework for system services.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/contextstored)

## Is contextstored a virus?

The genuine contextstored is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.contextstored"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreDuetContext.framework/Resources/contextstored`.

## Can I disable contextstored?

- System services requesting device context through com.apple.coreduetd.context would probably get no answer; which visible features depend on it is not known. (inferred)

**`launchctl disable`** (`com.apple.contextstored`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does contextstored do?

This launchd daemon runs as root, offers the Mach service com.apple.coreduetd.context, and is described by security firm Trellix as related to CoreDuet. Its entitlements, which show what it may access rather than what it does at a given moment, cover last user input time, screen layout, locations of interest, battery data, network information, nearby devices, protected CoreDuet knowledge storage and Biome data; Apple has no man page for it.

**Starts.** On demand.

**History.** In February 2023, Trellix reported a privilege escalation issue affecting contextstored, similar to one in coreduetd, and said macOS 13.2 fixed both. The announcement ties no specific CVE to contextstored.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.6 MB |
| CPU time, idle desktop | 21.92 s in 30 minutes, 22.56 s in the first hour after startup |
| Wakeups, idle desktop | 330 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.6 to 4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`.
- **Entitlements:** 39, among them private user data (2), protected system storage (1), kernel and hardware (3), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.coreduetd.context`.

<details><summary>All 39 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.read`

**Protected system storage**

- `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.kernel.override-cpumon`
- `com.apple.private.kernel.system-override`

**Network and iCloud**

- `com.apple.private.ids.nearby`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `com.apple.CallHistory.sync.allow`
- `com.apple.CommCenter.fine-grained`
- `com.apple.Contacts.database-allow`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.application-identifier`
- `com.apple.backboard.client`
- `com.apple.backboardd.lastUserEventTime`
- `com.apple.bulletinboard.observer`
- `com.apple.callkit`
- `com.apple.companionappd.connect.allow`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.gizmoappd.appmanager.allow`
- `com.apple.locationd.activity`
- `com.apple.locationd.effective_bundle`
- `com.apple.notify.root_access`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.biome.read-write`
- `com.apple.private.contextstored.read_write_shm`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.corewifi.readonly`
- `com.apple.private.memorystatus`
- `com.apple.rapport.people`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.sharing.DeviceDiscovery`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_analytics.refresh`

</details>

## launchd jobs

- `com.apple.contextstored` (daemon): `/System/Library/LaunchDaemons/com.apple.contextstored.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [MacBook Air (M1, 2020) experiencing frequent memory warnings due to high usage by contextstored and powerd processes](https://web.archive.org/web/20261119140925/https://discussions.apple.com/thread/256179297) (discussions.apple.com, archived copy): One user's report of very high memory use, seen only in search results; the page could not be opened.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about contextstored](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=contextstored%3A%20&process=contextstored) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22contextstored%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
