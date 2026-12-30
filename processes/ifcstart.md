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

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/ifcstart)

## Why it gets busy

- System startup, during the cache rebuild ([unix.com](https://www.unix.com/man-page/mojave/8/ifcstart/), documented)

## Is ifcstart a virus?

The genuine ifcstart is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ifcstart"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/ifcstart`.

## What does ifcstart do?

The com.apple.IFCStart job runs it as root, and Apple's man page says it should only be started at boot time via launchd, without saying which caches it rebuilds. The job offers no Mach services, and the binary has no entitlements.

**Starts.** At startup.

**History.** The man page is dated April 30, 2007. The same page appears in the macOS Mojave set and still ships with macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** none.

## Files

- `/System/Library/LaunchDaemons/com.apple.IFCStart.plist`: The launchd job that starts it, not cache data. ([source](https://www.unix.com/man-page/mojave/8/ifcstart/))

## launchd jobs

- `com.apple.IFCStart` (daemon): `/System/Library/LaunchDaemons/com.apple.IFCStart.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [mojave man page for ifcstart](https://www.unix.com/man-page/mojave/8/ifcstart/) (unix.com, 2007-04-30): Apple's man page, from the macOS Mojave set.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about ifcstart](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ifcstart%3A%20&process=ifcstart) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ifcstart%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
