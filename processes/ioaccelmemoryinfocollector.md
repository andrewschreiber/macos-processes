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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/ioaccelmemoryinfocollector)

## Is IOAccelMemoryInfoCollector a virus?

The genuine IOAccelMemoryInfoCollector is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOAccelMemoryInfoCollector"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/IOAccelMemoryInfoCollector`.

## What does IOAccelMemoryInfoCollector do?

launchd runs it as a root system daemon with the Mach services com.apple.gpumemd.client and com.apple.gpumemd.source, whose names suggest that some processes supply data and others read it, though no source confirms this. It holds the private Apple entitlement com.apple.private.ioaccelmemoryinfo and one covering access to IOKit drivers.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.gpumemd.client`, `com.apple.gpumemd.source`.

<details><summary>All 2 entitlements</summary>

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.private.ioaccelmemoryinfo`

</details>

## launchd jobs

- `com.apple.IOAccelMemoryInfoCollector` (daemon): `/System/Library/LaunchDaemons/com.apple.IOAccelMemoryInfoCollector.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about IOAccelMemoryInfoCollector](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOAccelMemoryInfoCollector%3A%20&process=IOAccelMemoryInfoCollector) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOAccelMemoryInfoCollector%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
