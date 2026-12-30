---
name: "AppleCentauriBeta"
summary: "Driver through which bluetoothd, the Bluetooth service, reaches the Bluetooth and Thread part of N1, Apple's wireless chip in recent Macs."
summary_basis: reported
path: "/System/Library/DriverExtensions/AppleCentauriBeta.dext/AppleCentauriBeta"
kind: driver
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleCentauriBeta

Driver through which bluetoothd, the Bluetooth service, reaches the Bluetooth and Thread part of N1, Apple's wireless chip in recent Macs.

| | |
|---|---|
| Kind | driver |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Bluetooth, Thread smart home radio, Apple N1 wireless chip |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AppleCentauriBeta](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriBeta%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriBeta%3A%20&process=AppleCentauriBeta) |

## What it does

Independent researchers describe three DriverKit extensions for the N1, each running as its own process outside the kernel: Alpha for Wi-Fi, Beta, and Control for starting and looking after the chip. We found no public description from Apple.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.driver.AppleCentauriBeta"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/AppleCentauriBeta.dext/AppleCentauriBeta`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Bluetooth on Macs with the N1 chip would probably stop working. ([inferred](https://almamatertech.com/notes/n1-1-meet-n1/))
- Thread would probably stop working too, because it shares this part of the chip. ([inferred](https://almamatertech.com/notes/n1-1-meet-n1/))

## Why it gets busy

**Normal or not?** On a Mac with the N1 chip, one report describes bluetoothd holding seven connections to this driver, with an eighth from threadradiod while Thread is active.

## What it can reach

- **Entitlements:** 9, among them kernel and hardware (5). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.developer.driverkit`, `com.apple.developer.driverkit.transport.afk`, `com.apple.developer.driverkit.transport.pci`, `com.apple.private.corecaptureclient.driverkit`, `com.apple.private.driverkit.driver-launch-configuration`

**Other:** `com.apple.driver.centauri.publish`, `com.apple.private.custom-coredump-location`, `com.apple.private.enable-coredump-on-panic`, `com.apple.security.app-sandbox`

</details>

## Files

- `/System/Volumes/Preboot/<volume>/boot/<hash>/usr/standalone/firmware/Centauri/ftab.bin`: Firmware package for the whole N1 chip, seen on an M6 Mac mini with macOS 27.0.1. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [N1 (M5/M6 Macs): which PCIe function carries Thread (802.15.4)?](https://github.com/aurora-silicon/linux/issues/2390) (GitHub, 2026-11-19): Device listings from several Macs, including which services connect when Thread is active.
2. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Explains the three N1 drivers, their client services, and the chip's firmware, from a Mac's own files and logs.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss AppleCentauriBeta

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleCentauriBeta](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriBeta%3A%20&process=AppleCentauriBeta) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriBeta%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applecentauribeta.md)
