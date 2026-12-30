---
name: "applessdstatistics"
summary: "A background daemon included with macOS that gathers statistics about the Mac's internal storage device."
summary_basis: documented
path: "/usr/libexec/applessdstatistics"
kind: daemon
launchd_labels: ["com.apple.applessdstatistics"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# applessdstatistics

A background daemon included with macOS that gathers statistics about the Mac's internal storage device.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about applessdstatistics](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applessdstatistics%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applessdstatistics%3A%20&process=applessdstatistics) |

## What it does

It runs as root from the launchd job com.apple.applessdstatistics and holds a private CacheDelete entitlement, whose purpose here is not documented. Apple's man page does not say what it collects or where that goes; it links against the CoreAnalytics and APFS frameworks, so it probably reports storage data to Apple's analytics system, but no source found confirms that.

**History.** Its man page is dated April 6, 2010. A 2017 study of the macOS Sierra 10.12.5 startup log lists applessdstatistics.activity among infrequent scheduled activities.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.applessdstatistics"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/applessdstatistics`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- After a 2016 update to macOS Sierra, a user with a 2009 iMac and a conventional hard disk reported constant disk reads. No report for current macOS versions was found. ([reported](https://web.archive.org/web/20261116221413/https://discussions.apple.com/thread/7798092), not rechecked)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `allow-softwareupdated`, `com.apple.private.CacheDelete`

</details>

## launchd jobs

- `com.apple.applessdstatistics` (daemon): `/System/Library/LaunchDaemons/com.apple.applessdstatistics.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss applessdstatistics

Seen it use too much CPU, or know what is missing here? [Open an issue about applessdstatistics](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applessdstatistics%3A%20&process=applessdstatistics) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applessdstatistics%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applessdstatistics.md)
