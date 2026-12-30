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

macOS 26, 27 · Seen on a Mac, not yet in a VM · driver

[Web page with charts](https://usesour.com/docs/macos/applecentauribeta)

## Normal or not?

On a Mac with the N1 chip, one report describes bluetoothd holding seven connections to this driver, with an eighth from threadradiod while Thread is active.

## Is AppleCentauriBeta a virus?

The genuine AppleCentauriBeta is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.driver.AppleCentauriBeta"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/AppleCentauriBeta.dext/AppleCentauriBeta`.

## Can I disable AppleCentauriBeta?

- Bluetooth on Macs with the N1 chip would probably stop working. ([almamatertech.com](https://almamatertech.com/notes/n1-1-meet-n1/), inferred)
- Thread would probably stop working too, because it shares this part of the chip. ([almamatertech.com](https://almamatertech.com/notes/n1-1-meet-n1/), inferred)

## What does AppleCentauriBeta do?

Independent researchers describe three DriverKit extensions for the N1, each running as its own process outside the kernel: Alpha for Wi-Fi, Beta, and Control for starting and looking after the chip. We found no public description from Apple.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Bluetooth, Thread smart home radio, Apple N1 wireless chip.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 9, among them kernel and hardware (5). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Kernel and hardware**

- `com.apple.developer.driverkit`
- `com.apple.developer.driverkit.transport.afk`
- `com.apple.developer.driverkit.transport.pci`
- `com.apple.private.corecaptureclient.driverkit`
- `com.apple.private.driverkit.driver-launch-configuration`

**Other**

- `com.apple.driver.centauri.publish`
- `com.apple.private.custom-coredump-location`
- `com.apple.private.enable-coredump-on-panic`
- `com.apple.security.app-sandbox`

</details>

## Files

- `/System/Volumes/Preboot/<volume>/boot/<hash>/usr/standalone/firmware/Centauri/ftab.bin`: Firmware package for the whole N1 chip, seen on an M6 Mac mini with macOS 27.0.1. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [N1 (M5/M6 Macs): which PCIe function carries Thread (802.15.4)?](https://github.com/aurora-silicon/linux/issues/2390) (GitHub, 2026-11-19): Device listings from several Macs, including which services connect when Thread is active.
2. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Explains the three N1 drivers, their client services, and the chip's firmware, from a Mac's own files and logs.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about AppleCentauriBeta](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriBeta%3A%20&process=AppleCentauriBeta) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriBeta%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
