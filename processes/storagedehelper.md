---
name: "StorageDEHelper"
summary: "Gathers statistics about the Mac's internal storage device, using Apple's applessdstatistics."
summary_basis: documented
path: "/usr/libexec/StorageDEHelper"
kind: daemon
launchd_labels: ["com.apple.storagede.helper"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# StorageDEHelper

Gathers statistics about the Mac's internal storage device, using Apple's applessdstatistics.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/storagedehelper)

## Is StorageDEHelper a virus?

The genuine StorageDEHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.StorageDEHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/StorageDEHelper`.

## Can I disable StorageDEHelper?

- Internal storage statistics gathered through this helper would probably be missing, but no source describes the effect. (inferred)

## What does StorageDEHelper do?

launchd runs it as root under the job com.apple.storagede.helper, with a Mach service of the same name for other processes. It links Apple's DiagnosticExtensions framework, so it probably supplies storage data for diagnostic reports, but its man page does not say which process calls it.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.storagede.helper`.

## launchd jobs

- `com.apple.storagede.helper` (daemon): `/System/Library/LaunchDaemons/com.apple.storagede.helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about StorageDEHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageDEHelper%3A%20&process=StorageDEHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageDEHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
