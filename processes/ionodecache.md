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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/ionodecache)

## Why is ionodecache using so much CPU?

- On Sierra in 2016, users tied CPU use above 100% to Eltima USB sharing software (FlexiHub and USB Network Gate). One user pointed to its kernel extensions interacting with the I/O Kit device registry. ([discussions.apple.com](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338), reported, not rechecked)

## What you can do

- If FlexiHub or USB Network Gate is installed, update it, or uninstall it from inside the app. Sierra users reported that the load ended after removal. Moving the app to the Trash left its daemon and kernel extensions behind. **Risk:** USB devices shared through it become unavailable. The 2016 reports may not apply to current macOS. ([discussions.apple.com](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338), reported, not rechecked)

## Is ionodecache a virus?

The genuine ionodecache is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ionodecache"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ionodecache`.

## Can I disable ionodecache?

- The cache would probably go stale or be missing, which could make some system crashes harder to diagnose. (inferred)

## What does ionodecache do?

Apple's manual page calls it the IOKit node caching daemon, after the macOS framework for devices and drivers. launchd starts it as root when the job loads, and the manual page says it is not meant to be invoked directly.

**Starts.** At startup.

**History.** Users reported it on macOS 10.12 Sierra in 2016. The Mojave manual page has the same description and date, May 10, 2017, as the current one.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Entitlements:** none.

## Files

- `/var/db/ionodecache.json`: Cached device tree, reported by a Sierra user in 2016. Not confirmed on current macOS. ([source](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338))

## launchd jobs

- `com.apple.ionodecache` (daemon): `/System/Library/LaunchDaemons/com.apple.ionodecache.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [ionodecache: CPU \>100% on Sierra](https://web.archive.org/web/20261119180512/https://discussions.apple.com/thread/7676338) (Apple Community, 2016, archived copy): Users trace the high CPU use to USB sharing software and compare fixes.
2. [How-to: fix ionodecache hogging CPU and memory on macOS Sierra.](https://www.isay.ro/how-to-fix-ionodecache-hogging-cpu-and-memory-on-macos-sierra/) (isay.ro, 2016-09-26): One user's manual removal of USB Network Gate. It deletes system-level files, so read it with care.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ionodecache](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ionodecache%3A%20&process=ionodecache) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ionodecache%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
