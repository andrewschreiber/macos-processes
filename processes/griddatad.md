---
name: "griddatad"
summary: "Probably supplies local electricity grid data to macOS features such as Grid Forecast in the Home app. Undocumented by Apple."
summary_basis: inferred
path: "/usr/libexec/griddatad"
kind: daemon
launchd_labels: ["com.apple.griddatad"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# griddatad

Probably supplies local electricity grid data to macOS features such as Grid Forecast in the Home app. Undocumented by Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Probably Grid Forecast in the Home app (contiguous U.S. only) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about griddatad](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22griddatad%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=griddatad%3A%20&process=griddatad) |

## What it does

launchd runs it as root, and it offers the Mach service com.apple.griddatad.registration. It links the private GridDataServices framework, CoreLocation and MapKit, so it probably matches grid data to a location; the Grid Forecast link is inferred from these names and frameworks.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.griddatad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/griddatad`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably features that need grid data, such as Grid Forecast; no source confirms this. (inferred)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.griddatad.registration`.
- **Network:** It is entitled to make outgoing connections, probably to fetch grid data; no source found names the servers.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.griddata.allow`, `com.apple.locationd.effective_bundle`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.ts.tmpdir`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.griddatad` (daemon): `/System/Library/LaunchDaemons/com.apple.griddatad.plist`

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
- Its files on disk

## Discuss griddatad

Seen it use too much CPU, or know what is missing here? [Open an issue about griddatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=griddatad%3A%20&process=griddatad) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22griddatad%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/griddatad.md)
