---
name: "ifcstart"
summary: "Rebuilds the cache files of macOS's international components at boot, started by launchd."
summary_basis: documented
path: "/usr/libexec/ifcstart"
kind: daemon
launchd_labels: ["com.apple.IFCStart"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ifcstart

Rebuilds the cache files of macOS's international components at boot, started by launchd.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about ifcstart](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ifcstart%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ifcstart%3A%20&process=ifcstart) |

## What it does

The com.apple.IFCStart job runs it as root, and Apple's man page says it should only be started at boot time via launchd, without saying which caches it rebuilds. The job offers no Mach services, and the binary has no entitlements.

**History.** The man page is dated April 30, 2007. The same page appears in the macOS Mojave set and still ships with macOS 27.3.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ifcstart"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ifcstart`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- System startup, during the cache rebuild ([documented](https://www.unix.com/man-page/mojave/8/ifcstart/))

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.IFCStart.plist`: The launchd job that starts it, not cache data. ([source](https://www.unix.com/man-page/mojave/8/ifcstart/))

## launchd jobs

- `com.apple.IFCStart` (daemon): `/System/Library/LaunchDaemons/com.apple.IFCStart.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mojave man page for ifcstart](https://www.unix.com/man-page/mojave/8/ifcstart/) (unix.com, 2007-04-30): Apple's man page, from the macOS Mojave set.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss ifcstart

Seen it use too much CPU, or know what is missing here? [Open an issue about ifcstart](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ifcstart%3A%20&process=ifcstart) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ifcstart%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ifcstart.md)
