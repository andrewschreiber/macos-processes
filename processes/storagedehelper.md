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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about StorageDEHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageDEHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageDEHelper%3A%20&process=StorageDEHelper) |

## What it does

launchd runs it as root under the job com.apple.storagede.helper, with a Mach service of the same name for other processes. It links Apple's DiagnosticExtensions framework, so it probably supplies storage data for diagnostic reports, but its man page does not say which process calls it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.StorageDEHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/StorageDEHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Internal storage statistics gathered through this helper would probably be missing, but no source describes the effect. (inferred)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.storagede.helper`.

## launchd jobs

- `com.apple.storagede.helper` (daemon): `/System/Library/LaunchDaemons/com.apple.storagede.helper.plist`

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
- What it connects to
- Its files on disk

## Discuss StorageDEHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about StorageDEHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=StorageDEHelper%3A%20&process=StorageDEHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22StorageDEHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/storagedehelper.md)
