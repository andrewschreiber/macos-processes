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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/applessdstatistics)

## Why it gets busy

- After a 2016 update to macOS Sierra, a user with a 2009 iMac and a conventional hard disk reported constant disk reads. No report for current macOS versions was found. ([discussions.apple.com](https://web.archive.org/web/20261116221413/https://discussions.apple.com/thread/7798092), reported, not rechecked)

## Is applessdstatistics a virus?

The genuine applessdstatistics is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.applessdstatistics"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/applessdstatistics`.

## What does applessdstatistics do?

It runs as root from the launchd job com.apple.applessdstatistics and holds a private CacheDelete entitlement, whose purpose here is not documented. Apple's man page does not say what it collects or where that goes; it links against the CoreAnalytics and APFS frameworks, so it probably reports storage data to Apple's analytics system, but no source found confirms that.

**Starts.** On demand.

**History.** Its man page is dated April 6, 2010. A 2017 study of the macOS Sierra 10.12.5 startup log lists applessdstatistics.activity among infrequent scheduled activities.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `allow-softwareupdated`
- `com.apple.private.CacheDelete`

</details>

## launchd jobs

- `com.apple.applessdstatistics` (daemon): `/System/Library/LaunchDaemons/com.apple.applessdstatistics.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about applessdstatistics](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=applessdstatistics%3A%20&process=applessdstatistics) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22applessdstatistics%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
