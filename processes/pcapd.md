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

macOS 15, 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/pcapd)

## Is pcapd a virus?

The genuine pcapd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.pcapd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/pcapd`.

## What does pcapd do?

launchd runs it as root with two Mach services, com.apple.pcapd-local and com.apple.pcapd-traceroute; its man page does not say which tools or apps use it. An iOS service of the same name supports diagnostic packet capture from the device to a trusted computer, but we found no source on how the two relate.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.pcapd-local`, `com.apple.pcapd-traceroute`.

## launchd jobs

- `com.apple.pcapd` (daemon): `/System/Library/LaunchDaemons/com.apple.pcapd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Apple support document on iOS diagnostic capabilities](https://support.apple.com/en-euro/100796) (support.apple.com, 2023-08-25): Apple's description of the iOS service, not the Mac one, including its trust and USB limits.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about pcapd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=pcapd%3A%20&process=pcapd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22pcapd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
