---
name: "dtfetchsymbolsd"
summary: "Copies symbol cache files from a device to the host computer, so a debugger there can show readable names in backtraces."
summary_basis: documented
path: "/usr/libexec/dtfetchsymbolsd"
kind: daemon
launchd_labels: ["com.apple.dt.fetchsymbolsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dtfetchsymbolsd

Copies symbol cache files from a device to the host computer, so a debugger there can show readable names in backtraces.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Xcode remote debugging, Debugger backtraces (symbolication) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about dtfetchsymbolsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dtfetchsymbolsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dtfetchsymbolsd%3A%20&process=dtfetchsymbolsd) |

## What it does

This DT Remote Services daemon is started by launchd as root from the job com.apple.dt.fetchsymbolsd. On a Mac, it probably serves the case where the Mac itself is being debugged from another computer.

**History.** The man page is dated October 14, 2021.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dtfetchsymbolsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dtfetchsymbolsd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Per the man page, a host without the symbol files must read symbols from device memory, which slows the start of every debug session. (documented)

## Why it gets busy

- Probably when a debugging host requests this system's symbol cache files, which can be several gigabytes, so disk reads and network traffic would be expected. (inferred)

## What it can reach

- **Entitlements:** 1, among them Network and iCloud (1). They show what it may do, not what it does.
- **Network:** It holds the network client entitlement. No source found names a fixed server or port.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.security.network.client`

</details>

## Files

- `~/Library/Developer/Xcode/iOS DeviceSupport/`: Where Xcode on the receiving host keeps symbols copied from iOS devices, one folder per iOS version and architecture. It is not this daemon's own data. ([source](https://sweetpad.hyzyla.dev/blog/2025/08/03/what-is-symbols/))

## launchd jobs

- `com.apple.dt.fetchsymbolsd` (daemon): `/System/Library/LaunchDaemons/com.apple.dt.fetchsymbolsd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [pymobiledevice3/services/dtfetchsymbols.py](https://github.com/doronz88/pymobiledevice3/blob/master/pymobiledevice3/services/dtfetchsymbols.py) (GitHub): Open source client for the related device service. Shows how files are listed and sent.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss dtfetchsymbolsd

Seen it use too much CPU, or know what is missing here? [Open an issue about dtfetchsymbolsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dtfetchsymbolsd%3A%20&process=dtfetchsymbolsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dtfetchsymbolsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dtfetchsymbolsd.md)
