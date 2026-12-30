---
name: "spinandd"
summary: "Stores and maintains data on a SPI NAND flash chip."
summary_basis: documented
path: "/usr/libexec/spinandd"
kind: daemon
launchd_labels: ["com.apple.storage.spinandd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spinandd

Stores and maintains data on a SPI NAND flash chip.

macOS 27 · Not seen running yet · daemon, runs as \_spinandd

[Web page with charts](https://usesour.com/docs/macos/spinandd)

## Why it gets busy

- Probably runs some scheduled background work, as it links BackgroundSystemTasks and has an activity scheduler entitlement; what that work is remains unknown. (inferred)

## Is spinandd a virus?

The genuine spinandd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.spinandd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spinandd`.

## What does spinandd do?

launchd runs it as a system daemon under its own account, \_spinandd, and its man page says it takes no arguments and users should not launch it manually. Its entitlements let it talk to a SPI NAND driver and write to NVRAM, but Apple does not say what data it stores or which Macs have the chip.

**Starts.** On demand.

**History.** First appeared in macOS 14.0, per its man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storage.spinandd`.

<details><summary>All 4 entitlements</summary>

**Kernel and hardware**

- `com.apple.private.iokit.nvram-write-access`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.driver.SPINandUserClient-allow`
- `com.apple.duet.activityscheduler.allow`

</details>

## launchd jobs

- `com.apple.storage.spinandd` (daemon): `/System/Library/LaunchDaemons/com.apple.storage.spinandd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about spinandd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spinandd%3A%20&process=spinandd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spinandd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
