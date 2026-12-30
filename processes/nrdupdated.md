---
name: "NRDUpdated"
summary: "Updates System Recovery, a recovery system stored on the Mac's disk. Apple's man page: Network Recovery on Disk Update daemon."
summary_basis: documented
path: "/usr/libexec/NRDUpdated"
kind: daemon
launchd_labels: ["com.apple.mobile.NRDUpdated"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NRDUpdated

Updates System Recovery, a recovery system stored on the Mac's disk. Apple's man page: Network Recovery on Disk Update daemon.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_softwareupdate |
| Starts | On demand |
| Connected with | macOS Recovery, Software Update |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about NRDUpdated](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NRDUpdated%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NRDUpdated%3A%20&process=NRDUpdated) |

## What it does

This launchd system daemon runs as \_softwareupdate and, per its man page, is not meant to be invoked directly. It links SoftwareUpdateCore, so it is probably part of the wider software update system, and its entitlements cover boot policy and loading trust caches.

**History.** The man page is dated 29 April 2021; we found no source for the first macOS version that included the daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobile.NRDUpdated"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/NRDUpdated`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- System Recovery would probably stop updating and could fall behind the installed macOS. (inferred)

## Why it gets busy

- One user reported about 100% CPU for more than 24 hours on an M1 Mac mini, before updating from macOS beta 7 to beta 8; we found no confirmed cause. ([reported](https://forums.macrumors.com/threads/i-think-i-am-having-a-weird-issue-updating-to-beta-8.2314688/), not rechecked)
- Probably when it fetches or installs a newer System Recovery. (inferred)

## What it can reach

- **Entitlements:** 11, among them security controls (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.NRDUpdated`.
- **Network:** Not documented. It links MobileAsset and has an entitlement for accessing asset types, so it probably gets updates through Apple's asset download system.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.amfi.can-load-trust-cache`, `com.apple.private.security.bootpolicy`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.private.CacheDelete`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.apfs.allocate_contig`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.domain-extension`, `com.apple.private.pmap.load-trust-cache`, `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.mobile.NRDUpdated` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.NRDUpdated.plist`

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

## Discuss NRDUpdated

Seen it use too much CPU, or know what is missing here? [Open an issue about NRDUpdated](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NRDUpdated%3A%20&process=NRDUpdated) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NRDUpdated%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nrdupdated.md)
