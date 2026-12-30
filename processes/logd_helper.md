---
name: "logd_helper"
summary: "Helper daemon for logd, which manages the macOS unified log; not meant to be run directly."
summary_basis: documented
path: "/usr/libexec/logd_helper"
kind: daemon
launchd_labels: ["com.apple.logd_helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# logd\_helper

Helper daemon for logd, which manages the macOS unified log; not meant to be run directly.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Unified log, Console app, log command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about logd\_helper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_helper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_helper%3A%20&process=logd_helper) |

## What it does

Apple's man page says only that it performs "various services" for logd; it runs as root from a launchd job, offers the Mach service com.apple.logd\_helper, and has entitlements to read loaded kernel extension information and write to protected locations, including the Preboot volume. It links CoreSymbolication, so it probably helps collect data for turning stored log entries into readable text, but Apple does not confirm this.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.logd_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logd_helper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

**Normal or not?** The Eclectic Light Company reports that logd and logd\_helper are both present from shortly after startup until shutdown.

## What it can reach

- **Entitlements:** 3, among them protected system storage (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.logd_helper`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.install`, `com.apple.rootless.volume.Preboot`

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`

</details>

## Files

- `/var/db/uuidtext/dsc`: Shared cache strings the logging system uses to rebuild log messages. A developer's note about iOS 27 links logd and logd\_helper to the shared caches behind it; not confirmed for macOS. ([source](https://github.com/x86sim/iDroid/pull/9))

## launchd jobs

- `com.apple.logd_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.logd_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss logd\_helper

Seen it use too much CPU, or know what is missing here? [Open an issue about logd\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_helper%3A%20&process=logd_helper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_helper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/logd_helper.md)
