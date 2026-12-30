---
name: "IOUserBluetoothSerialDriver"
summary: "Probably Apple's driver that presents Bluetooth serial connections as serial ports, such as Bluetooth-Incoming-Port, for apps to open."
summary_basis: inferred
path: "/System/Library/DriverExtensions/IOUserBluetoothSerialDriver.dext/IOUserBluetoothSerialDriver"
kind: driver
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IOUserBluetoothSerialDriver

Probably Apple's driver that presents Bluetooth serial connections as serial ports, such as Bluetooth-Incoming-Port, for apps to open.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · driver

[Web page with charts](https://usesour.com/docs/macos/iouserbluetoothserialdriver)

## Normal or not?

In a macOS 13 log, it started with Bluetooth, reported "has crashed 0 time(s)" and created its ports, which is a normal start, not a fault.

## Is IOUserBluetoothSerialDriver a virus?

The genuine IOUserBluetoothSerialDriver is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOUserBluetoothSerialDriver"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/IOUserBluetoothSerialDriver.dext/IOUserBluetoothSerialDriver`.

## Can I disable IOUserBluetoothSerialDriver?

- Apps that reach a Bluetooth device through a serial port would probably lose it; those using Apple's RFCOMM API directly may not depend on it. (inferred)

## What does IOUserBluetoothSerialDriver do?

It is a DriverKit extension, so it runs outside the kernel, with entitlements for DriverKit and the serial driver family. A macOS 13 log posted on GitHub shows it attached to IOBluetoothDevice and creating pseudo serial ports, one with a name that begins "Bluetooth-Incomi".

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Bluetooth, Bluetooth serial ports, Bluetooth-Incoming-Port.

**History.** A log posted in October 2022 shows it in macOS 13 Ventura; no source found says when it first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Entitlements:** 2, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Kernel and hardware**

- `com.apple.developer.driverkit`
- `com.apple.developer.driverkit.family.serial`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about IOUserBluetoothSerialDriver](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOUserBluetoothSerialDriver%3A%20&process=IOUserBluetoothSerialDriver) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOUserBluetoothSerialDriver%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
