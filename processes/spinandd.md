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

| | |
|---|---|
| Kind | daemon |
| Runs as | \_spinandd |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about spinandd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spinandd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spinandd%3A%20&process=spinandd) |

## What it does

launchd runs it as a system daemon under its own account, \_spinandd, and its man page says it takes no arguments and users should not launch it manually. Its entitlements let it talk to a SPI NAND driver and write to NVRAM, but Apple does not say what data it stores or which Macs have the chip.

**History.** First appeared in macOS 14.0, per its man page.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.spinandd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spinandd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Probably runs some scheduled background work, as it links BackgroundSystemTasks and has an activity scheduler entitlement; what that work is remains unknown. (inferred)

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.storage.spinandd`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.nvram-write-access`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.driver.SPINandUserClient-allow`, `com.apple.duet.activityscheduler.allow`

</details>

## launchd jobs

- `com.apple.storage.spinandd` (daemon): `/System/Library/LaunchDaemons/com.apple.storage.spinandd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss spinandd

Seen it use too much CPU, or know what is missing here? [Open an issue about spinandd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spinandd%3A%20&process=spinandd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spinandd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/spinandd.md)
