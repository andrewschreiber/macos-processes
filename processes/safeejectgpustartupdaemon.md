---
name: "SafeEjectGPUStartupDaemon"
summary: "Probably does startup work for safely disconnecting an external GPU (eGPU). Apple does not document this daemon."
summary_basis: inferred
path: "/System/Library/CoreServices/Menu Extras/SafeEjectGPUExtra.menu/Contents/MacOS/SafeEjectGPUStartupDaemon"
kind: daemon
launchd_labels: ["com.apple.SafeEjectGPUStartupDaemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafeEjectGPUStartupDaemon

Probably does startup work for safely disconnecting an external GPU (eGPU). Apple does not document this daemon.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | External graphics processors (eGPU), eGPU icon in the menu bar |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about SafeEjectGPUStartupDaemon](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafeEjectGPUStartupDaemon%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafeEjectGPUStartupDaemon%3A%20&process=SafeEjectGPUStartupDaemon) |

## What it does

This launchd daemon runs as root from inside the SafeEjectGPUExtra menu bar bundle. Apple says eGPUs need a Mac with an Intel processor, so it probably has little to do on Apple silicon.

**History.** A forum user named its job file in December 2018, while testing the macOS 10.14.3 beta, and a list generated on macOS 10.15 includes it. The version that first shipped it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafeEjectGPUStartupDaemon"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Menu Extras/SafeEjectGPUExtra.menu/Contents/MacOS/SafeEjectGPUStartupDaemon`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.SafeEjectGPUStartupDaemon.plist`: The launchd job file, as listed on macOS 10.15; not user data. ([source](https://Gist.github.com/varenc/4be11dcf11aa26bc71fcae28f24b187d))

## launchd jobs

- `com.apple.SafeEjectGPUStartupDaemon` (daemon): `/System/Library/LaunchDaemons/com.apple.SafeEjectGPUStartupDaemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SafeEjectGPU(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/SafeEjectGPU.8.html) (keith.github.io): Copy of the man page for the related command. Explains the eject stages and how apps are moved off an eGPU.
2. [\[pre-release\] macOS Mojave 10.14.3 - Page 2](https://www.insanelymac.com/forum/topic/336841-pre-release-macos-mojave-10143/page/2/) (insanelymac.com, 2018-12-23): One user's report of SafeEjectGPUService memory use and console spam. The workaround, renaming system files, is risky.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss SafeEjectGPUStartupDaemon

Seen it use too much CPU, or know what is missing here? [Open an issue about SafeEjectGPUStartupDaemon](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafeEjectGPUStartupDaemon%3A%20&process=SafeEjectGPUStartupDaemon) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafeEjectGPUStartupDaemon%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/safeejectgpustartupdaemon.md)
