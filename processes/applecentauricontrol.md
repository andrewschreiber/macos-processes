---
name: "AppleCentauriControl"
summary: "Driver for the control function of Apple's N1 wireless chip (Centauri), through which macOS starts and manages the chip."
summary_basis: reported
path: "/System/Library/DriverExtensions/AppleCentauriControl.dext/AppleCentauriControl"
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

# AppleCentauriControl

Driver for the control function of Apple's N1 wireless chip (Centauri), through which macOS starts and manages the chip.

macOS 26, 27 · Seen on a Mac, not yet in a VM · driver

[Web page with charts](https://usesour.com/docs/macos/applecentauricontrol)

## Is AppleCentauriControl a virus?

The genuine AppleCentauriControl is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.driver.AppleCentauriControl"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/AppleCentauriControl.dext/AppleCentauriControl`.

## Can I disable AppleCentauriControl?

- Probably Wi-Fi, Bluetooth and Thread on Macs with the N1 chip. ([almamatertech.com](https://almamatertech.com/notes/n1-1-meet-n1/), inferred)

## What does AppleCentauriControl do?

A teardown by Almamater Technologies found this DriverKit driver, which runs outside the kernel, alongside two other N1 drivers: one for Wi-Fi, one for Bluetooth and Thread. It says the system service centaurid holds most connections to this driver and sends the chip its firmware at boot, while entitlements for PCI access, coprocessor logging and core dumps suggest it probably also helps collect chip logs and crash data.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Wi-Fi, Bluetooth, Thread.

**History.** First version unknown. A developer reported in May 2026 that panic logs from an M5 Pro Mac on macOS 26.4.1 name this driver.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 10, among them kernel and hardware (6). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Kernel and hardware**

- `com.apple.developer.driverkit`
- `com.apple.developer.driverkit.transport.afk`
- `com.apple.developer.driverkit.transport.pci`
- `com.apple.private.corecaptureclient.driverkit`
- `com.apple.private.driverkit.allows-publish`
- `com.apple.private.driverkit.driver-launch-configuration`

**Other**

- `com.apple.private.coprocessor-logging`
- `com.apple.private.custom-coredump-location`
- `com.apple.private.enable-coredump-on-panic`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Explains the N1's three functions and drivers, with a boot log from an M6 Mac mini on macOS 27.0.1.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about AppleCentauriControl](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriControl%3A%20&process=AppleCentauriControl) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriControl%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
