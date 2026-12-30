---
name: "ionodecache"
summary: "Caches device memory mappings on disk, which can help find the cause of a system crash."
summary_basis: documented
path: "/System/Library/CoreServices/ionodecache"
kind: daemon
launchd_labels: ["com.apple.ionodecache"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ionodecache

Caches device memory mappings on disk, which can help find the cause of a system crash.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about ionodecache](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ionodecache%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ionodecache%3A%20&process=ionodecache) |

## What it does

Apple's manual page calls it the IOKit node caching daemon, after the macOS framework for devices and drivers. launchd starts it as root when the job loads, and the manual page says it is not meant to be invoked directly.

**History.** Users reported it on macOS 10.12 Sierra in 2016. The Mojave manual page has the same description and date, May 10, 2017, as the current one.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ionodecache"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ionodecache`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The cache would probably go stale or be missing, which could make some system crashes harder to diagnose. (inferred)

## Why it gets busy

- On Sierra in 2016, users tied CPU use above 100% to Eltima USB sharing software (FlexiHub and USB Network Gate). One user pointed to its kernel extensions interacting with the I/O Kit device registry. ([reported](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338), not rechecked)

## What you can do

- If FlexiHub or USB Network Gate is installed, update it, or uninstall it from inside the app. Sierra users reported that the load ended after removal. Moving the app to the Trash left its daemon and kernel extensions behind. **Risk:** USB devices shared through it become unavailable. The 2016 reports may not apply to current macOS. ([reported](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338), not rechecked)

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/ionodecache.json`: Cached device tree, reported by a Sierra user in 2016. Not confirmed on current macOS. ([source](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338))

## launchd jobs

- `com.apple.ionodecache` (daemon): `/System/Library/LaunchDaemons/com.apple.ionodecache.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ionodecache: CPU \>100% on Sierra](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338) (Apple Community, 2016, archived copy): Users trace the high CPU use to USB sharing software and compare fixes.
2. [How-to: fix ionodecache hogging CPU and memory on macOS Sierra.](https://www.isay.ro/how-to-fix-ionodecache-hogging-cpu-and-memory-on-macos-sierra/) (isay.ro, 2016-09-26): One user's manual removal of USB Network Gate. It deletes system-level files, so read it with care.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss ionodecache

Seen it use too much CPU, or know what is missing here? [Open an issue about ionodecache](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ionodecache%3A%20&process=ionodecache) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ionodecache%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ionodecache.md)
