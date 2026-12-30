---
name: "usbctelemetryd"
summary: "Probably collects statistics about the Mac's USB-C ports or connections for Apple's analytics system. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/usbctelemetryd"
kind: daemon
launchd_labels: ["com.apple.usbctelemetryd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbctelemetryd

Probably collects statistics about the Mac's USB-C ports or connections for Apple's analytics system. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On a schedule |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about usbctelemetryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbctelemetryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbctelemetryd%3A%20&process=usbctelemetryd) |

## What it does

This Apple daemon, which launchd runs as root, links IOKit, for hardware information, and CoreAnalytics, Apple's private analytics framework. Its launchd job lists no Mach services for other processes to call, and the exact data it collects is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbctelemetryd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/usbctelemetryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.usbctelemetryd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

## What it can reach

- **Entitlements:** none.

## launchd jobs

- `com.apple.usbctelemetryd` (daemon): `/System/Library/LaunchDaemons/com.apple.usbctelemetryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss usbctelemetryd

Seen it use too much CPU, or know what is missing here? [Open an issue about usbctelemetryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbctelemetryd%3A%20&process=usbctelemetryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbctelemetryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usbctelemetryd.md)
