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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/griddatad)

## Is griddatad a virus?

The genuine griddatad is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.griddatad"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/griddatad`.

## Can I disable griddatad?

- Probably features that need grid data, such as Grid Forecast; no source confirms this. (inferred)

## What does griddatad do?

launchd runs it as root, and it offers the Mach service com.apple.griddatad.registration. It links the private GridDataServices framework, CoreLocation and MapKit, so it probably matches grid data to a location; the Grid Forecast link is inferred from these names and frameworks.

**Starts.** On demand.

**Connected with.** Probably Grid Forecast in the Home app (contiguous U.S. only).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 8, among them Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.griddatad.registration`.
- **Network:** It is entitled to make outgoing connections, probably to fetch grid data; no source found names the servers.

<details><summary>All 8 entitlements</summary>

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.griddata.allow`
- `com.apple.locationd.effective_bundle`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.tmpdir`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.griddatad` (daemon): `/System/Library/LaunchDaemons/com.apple.griddatad.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about griddatad](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=griddatad%3A%20&process=griddatad) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22griddatad%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
