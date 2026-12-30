---
name: "pcapd"
summary: "Apple's background service that supports collecting network diagnostics information. Not meant to be started by hand."
summary_basis: documented
path: "/usr/libexec/pcapd"
kind: daemon
launchd_labels: ["com.apple.pcapd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# pcapd

Apple's background service that supports collecting network diagnostics information. Not meant to be started by hand.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about pcapd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcapd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcapd%3A%20&process=pcapd) |

## What it does

launchd runs it as root with two Mach services, com.apple.pcapd-local and com.apple.pcapd-traceroute; its man page does not say which tools or apps use it. An iOS service of the same name supports diagnostic packet capture from the device to a trusted computer, but we found no source on how the two relate.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.pcapd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pcapd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.pcapd-local`, `com.apple.pcapd-traceroute`.

## launchd jobs

- `com.apple.pcapd` (daemon): `/System/Library/LaunchDaemons/com.apple.pcapd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple support document on iOS diagnostic capabilities](https://support.apple.com/en-euro/100796) (support.apple.com, 2023-08-25): Apple's description of the iOS service, not the Mac one, including its trust and USB limits.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss pcapd

Seen it use too much CPU, or know what is missing here? [Open an issue about pcapd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcapd%3A%20&process=pcapd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcapd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/pcapd.md)
