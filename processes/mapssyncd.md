---
name: "mapssyncd"
summary: "Handles Maps user data and syncs it through iCloud."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MapsSync.framework/mapssyncd"
kind: agent
launchd_labels: ["com.apple.Maps.mapssyncd"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mapssyncd

Handles Maps user data and syncs it through iCloud.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Maps, Pinned locations and guides in Maps, Recents in Maps, Visited Places in Maps, iCloud |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about mapssyncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mapssyncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mapssyncd%3A%20&process=mapssyncd) |

## What it does

This launchd agent runs as the logged-in user and offers Mach services for the MapsSync store, cache and sync service. Apple says Maps syncs pinned locations, recents, visited places and guides with end-to-end encryption, for users who sign in with two-factor authentication.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Maps.mapssyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MapsSync.framework/mapssyncd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably pinned locations, guides, recents and visited places stop syncing between this Mac and other devices. (inferred)
- Maps may fail to load or save this data, because the man page says the process also handles user data operations. (inferred)

## Why it gets busy

- Probably when Maps data changes on this Mac or another device with the same Apple Account. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceLiverpool`.
- **Entitlements:** 28, among them private user data (1), protected system storage (1), kernel and hardware (1), Network and iCloud (12). They show what it may do, not what it does.
- **Mach services:** `com.apple.Maps.MapsSync.cache`, `com.apple.Maps.MapsSync.service`, `com.apple.Maps.MapsSync.store`, `com.apple.Maps.MapsSync.xpc`, `com.apple.aps.mapssyncd`.
- **Network:** It syncs with iCloud, according to its man page. Its entitlements and Mach services show that it uses CloudKit and the Apple Push Notification service. No source found lists its exact hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.MapsSync`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.masquerade`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.spi`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`, `com.apple.security.ts.cloudkit-client`

**Other:** `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.geoservices.offline.cohort-id`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.application-group-support`, `com.apple.security.ts.geoservices`, `com.apple.security.ts.tmpdir`, `com.apple.usermanagerd.persona.fetch`, `platform-application`

</details>

## launchd jobs

- `com.apple.Maps.mapssyncd` (agent): `/System/Library/LaunchAgents/com.apple.Maps.mapssyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- Its files on disk

## Discuss mapssyncd

Seen it use too much CPU, or know what is missing here? [Open an issue about mapssyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mapssyncd%3A%20&process=mapssyncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mapssyncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mapssyncd.md)
