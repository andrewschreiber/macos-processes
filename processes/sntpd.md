---
name: "sntpd"
summary: "A very simple time server that lets other devices, such as Macs running timed, get this Mac's time over SNTP."
summary_basis: documented
path: "/usr/sbin/sntpd"
kind: daemon
launchd_labels: ["com.apple.sntpd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sntpd

A very simple time server that lets other devices, such as Macs running timed, get this Mac's time over SNTP.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_sntpd |
| Starts | Kept running by launchd |
| Connected with | Serving time to other devices on a network |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about sntpd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sntpd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sntpd%3A%20&process=sntpd) |

## What it does

The separate timed service handles the Mac's own clock. The man page gives a launchctl command to enable sntpd, which suggests it is off until an administrator turns it on.

**History.** The man page says sntpd first appeared in macOS 11.1. The Eclectic Light Company lists it as an addition in macOS 11.0 Big Sur.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.sntpd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/sntpd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Devices set to use this Mac as their time server no longer get time from it. (inferred)

**Supported way to turn it off.** The man page turns it on with: sudo launchctl enable system/com.apple.sntpd. The matching command to turn it off is: sudo launchctl disable system/com.apple.sntpd. This changes whether the job may load, and does not stop a running copy.

## Why it gets busy

**Normal or not?** The Eclectic Light Company reports that macOS does not appear to use sntpd routinely. If it is running, check whether someone set up this Mac as a time server.

## What you can do

- If clients treat this Mac as unsynchronized, check /var/sntpd/state.bin, which sntpd creates as unsynchronized when missing. The man page points to sntp(1) for syncing with a higher server. **Risk:** Reading the file changes nothing; replacing its contents changes what every client is told. ([inferred](https://keith.github.io/xcode-man-pages/sntpd.8.html))
- For a primary server that does not sync from another, use the -L option, which writes a header for a stratum 1 uncalibrated local clock. **Risk:** Overwrites the existing state; clients may then follow this Mac's clock even if it is wrong. ([documented](https://keith.github.io/xcode-man-pages/sntpd.8.html))

## What it can reach

- **Entitlements:** none.
- **Network:** It answers SNTP requests from clients. The man page names no port; the SNTP standard is UDP 123.

## Files

- `/var/sntpd/state.bin`: SNTP header data used in replies, created from an unsynchronized template if missing. ([source](https://keith.github.io/xcode-man-pages/sntpd.8.html))
- `/System/Library/LaunchDaemons/com.apple.sntpd.plist`: The launchd job that starts it. ([source](https://keith.github.io/xcode-man-pages/sntpd.8.html))

## launchd jobs

- `com.apple.sntpd` (daemon): `/System/Library/LaunchDaemons/com.apple.sntpd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SNTPD(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/sntpd.8.html) (keith.github.io): Web copy of Apple's man page, with both options and file locations.

## Not known yet

- Result of removing it
- Why it gets busy

## Discuss sntpd

Seen it use too much CPU, or know what is missing here? [Open an issue about sntpd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sntpd%3A%20&process=sntpd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sntpd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/sntpd.md)
