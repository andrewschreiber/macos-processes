---
name: "IOAccelMemoryInfoCollector"
summary: "Probably collects graphics processor memory usage and passes it to other system software. Apple does not describe it publicly."
summary_basis: inferred
path: "/usr/libexec/IOAccelMemoryInfoCollector"
kind: daemon
launchd_labels: ["com.apple.IOAccelMemoryInfoCollector"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IOAccelMemoryInfoCollector

Probably collects graphics processor memory usage and passes it to other system software. Apple does not describe it publicly.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about IOAccelMemoryInfoCollector](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOAccelMemoryInfoCollector%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOAccelMemoryInfoCollector%3A%20&process=IOAccelMemoryInfoCollector) |

## What it does

launchd runs it as a root system daemon with the Mach services com.apple.gpumemd.client and com.apple.gpumemd.source, whose names suggest that some processes supply data and others read it, though no source confirms this. It holds the private Apple entitlement com.apple.private.ioaccelmemoryinfo and one covering access to IOKit drivers.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOAccelMemoryInfoCollector"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/IOAccelMemoryInfoCollector`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 2, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.gpumemd.client`, `com.apple.gpumemd.source`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.ioaccelmemoryinfo`

</details>

## launchd jobs

- `com.apple.IOAccelMemoryInfoCollector` (daemon): `/System/Library/LaunchDaemons/com.apple.IOAccelMemoryInfoCollector.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IOAccelMemoryInfoCollector

Seen it use too much CPU, or know what is missing here? [Open an issue about IOAccelMemoryInfoCollector](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOAccelMemoryInfoCollector%3A%20&process=IOAccelMemoryInfoCollector) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOAccelMemoryInfoCollector%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ioaccelmemoryinfocollector.md)
