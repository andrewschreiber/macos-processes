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

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/logd_helper)

## Normal or not?

The Eclectic Light Company reports that logd and logd\_helper are both present from shortly after startup until shutdown.

## Is logd\_helper a virus?

The genuine logd\_helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.logd_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/logd_helper`.

## What does logd\_helper do?

Apple's man page says only that it performs "various services" for logd; it runs as root from a launchd job, offers the Mach service com.apple.logd\_helper, and has entitlements to read loaded kernel extension information and write to protected locations, including the Preboot volume. It links CoreSymbolication, so it probably helps collect data for turning stored log entries into readable text, but Apple does not confirm this.

**Starts.** On demand.

**Connected with.** Unified log, Console app, log command.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (2), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.logd_helper`.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.install`
- `com.apple.rootless.volume.Preboot`

**Kernel and hardware**

- `com.apple.private.kernel.get-kext-info`

</details>

## Files

- `/var/db/uuidtext/dsc`: Shared cache strings the logging system uses to rebuild log messages. A developer's note about iOS 27 links logd and logd\_helper to the shared caches behind it; not confirmed for macOS. ([source](https://github.com/x86sim/iDroid/pull/9))

## launchd jobs

- `com.apple.logd_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.logd_helper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about logd\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=logd_helper%3A%20&process=logd_helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22logd_helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
