---
name: "clocksyncd"
summary: "Manages the Mac's clock and timing sources and connects apps to them, for features such as Precision Time Protocol (PTP) and USB SSAM."
summary_basis: documented
path: "/usr/libexec/clocksyncd"
kind: daemon
launchd_labels: ["com.apple.clocksyncd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# clocksyncd

Manages the Mac's clock and timing sources and connects apps to them, for features such as Precision Time Protocol (PTP) and USB SSAM.

macOS 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/clocksyncd)

## Normal or not?

Apple's man page says it launches automatically on demand, so neither its presence nor its absence when unneeded is in itself a fault.

## Is clocksyncd a virus?

The genuine clocksyncd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.clocksyncd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/clocksyncd`.

## Can I disable clocksyncd?

- Apps and system features that get PTP or other shared clock timing through it would probably lose that synchronization. ([keith.github.io](https://keith.github.io/xcode-man-pages/clocksyncd.1.html), inferred)

## What does clocksyncd do?

Launchd starts it as root, and Apple's man page says not to launch it manually. It links Apple's private TimeSync framework and offers three Mach services under com.apple.timesync, including one for PTP management.

**Starts.** On demand.

**History.** The man page is dated September 5, 2025. No source found says which macOS version first included the process.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.4 MB |
| CPU time, idle desktop | 4.94 s in 30 minutes, 9.58 s in the first hour after startup |
| Wakeups, idle desktop | 22 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.9 to 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 9, among them kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.timesync.expositor`, `com.apple.timesync.manager`, `com.apple.timesync.ptp.manager`.
- **Network:** PTP synchronizes clocks between devices over a network. It holds a private entitlement for reserved network ports, but no source found lists its actual ports or peers.

<details><summary>All 9 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.network.reserved-port`

**Other**

- `com.apple.private.master-sync-generator.user-access`
- `com.apple.private.mgshub.user-access`
- `com.apple.private.timesync.clocksync`
- `com.apple.private.timesync.getsyncinfo`
- `com.apple.private.timesync.reversesync`
- `com.apple.private.timesync.timeofdayptpinstance`
- `com.apple.private.timesync.tsn-capture`

</details>

## launchd jobs

- `com.apple.clocksyncd` (daemon): `/System/Library/LaunchDaemons/com.apple.clocksyncd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [clocksyncd(1) man page](https://keith.github.io/xcode-man-pages/clocksyncd.1.html) (keith.github.io, 2025-09-05): Online copy of Apple's man page.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about clocksyncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=clocksyncd%3A%20&process=clocksyncd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22clocksyncd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
