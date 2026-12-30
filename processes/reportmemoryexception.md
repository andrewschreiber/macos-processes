---
name: "ReportMemoryException"
summary: "Writes diagnostic logs about memory use when the system signals an event, such as a process exceeding its memory limit."
summary_basis: documented
path: "/usr/libexec/ReportMemoryException"
kind: daemon
launchd_labels: ["com.apple.ReportMemoryException"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ReportMemoryException

Writes diagnostic logs about memory use when the system signals an event, such as a process exceeding its memory limit.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_reportmemoryexception |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ReportMemoryException](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportMemoryException%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportMemoryException%3A%20&process=ReportMemoryException) |

## What it does

Only launchd should start this system daemon, which runs as its own user, \_reportmemoryexception, not as root. Its entitlements refer to system corpses (kernel snapshots of a process), graphics accelerator memory and IOSurface data, so its analysis can probably include these.

**History.** Its man page is dated April 9, 2018. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ReportMemoryException"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ReportMemoryException`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 4 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Its memory usage logs would probably be missing. (inferred)

## Why it gets busy

- A system event such as a memory limit violation makes it generate a memory usage log. ([documented](https://manp.gs/mac/8/ReportMemoryException))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.ReportMemoryException`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.get-system-corpse`, `com.apple.private.ioaccelmemoryinfo`, `com.apple.private.iosurfaceinfo`

</details>

## launchd jobs

- `com.apple.ReportMemoryException` (daemon): `/System/Library/LaunchDaemons/com.apple.ReportMemoryException.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss ReportMemoryException

Seen it use too much CPU, or know what is missing here? [Open an issue about ReportMemoryException](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportMemoryException%3A%20&process=ReportMemoryException) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportMemoryException%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/reportmemoryexception.md)
