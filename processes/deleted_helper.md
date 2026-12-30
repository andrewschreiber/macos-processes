---
name: "deleted_helper"
summary: "Root helper of deleted, the CacheDelete daemon, that deletes purgeable files on APFS volumes when macOS needs free space."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CacheDelete.framework/deleted_helper"
kind: daemon
launchd_labels: ["com.apple.deleted_helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# deleted\_helper

Root helper of deleted, the CacheDelete daemon, that deletes purgeable files on APFS volumes when macOS needs free space.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Purgeable space, Free space figures in Finder, Automatic cache purging |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about deleted\_helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deleted_helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deleted_helper%3A%20&process=deleted_helper) |

## What it does

Its man page calls it the APFS purge daemon; it waits for purge messages from deleted and is not meant to be started by hand. Eclectic Light reports that deleted also calls it to total a volume's purgeable file data.

**History.** Its man page is dated February 5, 2019. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.deleted_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CacheDelete.framework/deleted_helper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, macOS could not purge APFS files on demand, so some operations could fail for lack of space. (inferred)
- Probably, the purgeable part of free space figures would be wrong or missing. (inferred)

## Why it gets busy

- The deleted daemon asks it to purge files because an operation, such as a large file copy, needs space. ([reported](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/))
- Emptying the Trash in Finder makes deleted refresh its purgeable space totals, which the helper works out. ([reported](https://eclecticlight.co/2023/04/27/where-does-macos-get-its-volume-free-space-figures-from/))
- Installing a macOS update, when purging is frequent even with plenty of free space. ([reported](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/))

**Normal or not?** Bursts of purging during a macOS update, or when a large copy needs space, are expected. In the log, this work appears under the subsystem com.apple.cache\_delete.

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.cache_delete_orphan_dir_handler`, `com.apple.deleted_helper`, `com.apple.deleted_helper.purge_specific_apps`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.apfs.clonegroup`, `com.apple.private.apfs.get_purgeable_bulk_info`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.security.datavault.controller`, `com.apple.private.vfs.entitled-reserve-access`

</details>

## Files

- `/System/Library/CacheDelete`: Property lists naming the caching services deleted manages; part of macOS, not written by the helper. ([source](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/))

## launchd jobs

- `com.apple.deleted_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.deleted_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Caches and purging in macOS Tahoe](https://eclecticlight.co/2026/09/02/caches-and-purging-in-macos-tahoe/) (eclecticlight.co, 2026-09-02): Shows log entries from a macOS 26 purge and explains urgency levels.
2. [Where does macOS get its volume free space figures from?](https://eclecticlight.co/2023/04/27/where-does-macos-get-its-volume-free-space-figures-from/) (eclecticlight.co, 2023-04-27): Follows a free space refresh step by step, including when deleted calls its helper.
3. [Ventura space management: what gets purged and how?](https://eclecticlight.co/2023/04/19/ventura-space-management-what-gets-purged-and-how/) (eclecticlight.co, 2023-04-19): Tests purging on a volume and shows the helper's log line with the result.
4. [deleted\_helper(8)](https://keith.github.io/xcode-man-pages/deleted_helper.8.html) (keith.github.io, 2019-02-05): Mirror of Apple's short man page, not found on macOS 27.3.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to

## Discuss deleted\_helper

Seen it use too much CPU, or know what is missing here? [Open an issue about deleted\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deleted_helper%3A%20&process=deleted_helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deleted_helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deleted_helper.md)
