---
name: "deviceinterfaced"
summary: "Gives Apple's restore software low-level Debug USB access to a connected iPhone, iPad or Mac in DFU mode."
summary_basis: reported
path: "/Library/Apple/System/Library/PrivateFrameworks/DeviceInterface.framework/Support/deviceinterfaced"
kind: daemon
launchd_labels: ["com.apple.deviceinterfaced"]
macos_versions: ["15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# deviceinterfaced

Gives Apple's restore software low-level Debug USB access to a connected iPhone, iPad or Mac in DFU mode.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Restoring an iPhone or iPad from DFU mode, Reviving or restoring a Mac from DFU mode |
| macOS versions | 15, 26, 27. Not known for 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about deviceinterfaced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deviceinterfaced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deviceinterfaced%3A%20&process=deviceinterfaced) |

## What it does

Developers of open source restore tools say its private entitlement com.apple.private.debug-usb.access is required to open the interface, even for root. Tools can ask it to list a device and to load and boot restore images, and an idevicerestore developer says it runs as root.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.deviceinterfaced"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/PrivateFrameworks/DeviceInterface.framework/Support/deviceinterfaced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- DFU restores of devices that use the Debug USB interface would probably fail, because Apple's MobileDevice framework is reported to restore them through this daemon. ([inferred](https://github.com/doronz88/pymobiledevice3/pull/2144))

## Why it gets busy

- An iPhone or iPad in DFU mode is connected by USB, and the daemon takes exclusive hold of its USB interface. ([reported](https://developer.apple.com/forums/thread/805284), not rechecked)
- A device in DFU mode reconnects during a restore, and the daemon can claim the USB interface before a third-party restore tool does. ([reported](https://github.com/libimobiledevice/idevicerestore/pull/795))
- Several restores run at once, with more than one program sending requests to the daemon. ([reported](https://github.com/fcjr/restorekit/pull/104))

## What you can do

- If a third-party restore tool fails on a Debug USB device in DFU mode, let only one program talk to that device at a time, then retry. The daemon rejects requests while it handles another client's. **Risk:** A restore can erase the device. Do not close a program in the middle of one. ([reported](https://github.com/fcjr/restorekit/pull/104))
- To restore a device with an A16 or later chip from DFU mode with pymobiledevice3, use version 11.48.0 or later, which works through this daemon on macOS. **Risk:** Not supported by Apple; a restore can erase the device. ([reported](https://github.com/doronz88/pymobiledevice3/releases/tag/v11.48.0))

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.deviceinterfaced.device-interface-client`, `com.apple.deviceinterfaced.tadfu-transport-server`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.developer.driverkit.userclient-access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.AppleRSMChannel.access`, `com.apple.private.debug-usb.access`

</details>

## launchd jobs

- `com.apple.deviceinterfaced` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.deviceinterfaced.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Retry brief KIS identity read failures on macOS](https://github.com/fcjr/restorekit/pull/108) (GitHub, 2026-12-15): How a failed read through the daemon can hide an attached Mac, with measured results.
2. [macOS: let one process at a time talk to a Debug USB device](https://github.com/fcjr/restorekit/pull/104) (GitHub, 2026-12-07): Why parallel restores fail and how one tool takes turns, tested on macOS 27.3.
3. [irecv: Restore A16-or-later devices from DFU mode (KIS), and an easier DFU guide](https://github.com/doronz88/pymobiledevice3/pull/2144) (GitHub, 2026-10-29): The daemon's place in the restore path and a completed iPhone restore through it.
4. [iPhone/iPad DFU and Apple deviceinterfaced process](https://developer.apple.com/forums/thread/805284) (Apple Developer Forums): A developer reports that the daemon claims an iPhone 15 in DFU mode. Apple's reply offers no support.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss deviceinterfaced

Seen it use too much CPU, or know what is missing here? [Open an issue about deviceinterfaced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deviceinterfaced%3A%20&process=deviceinterfaced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deviceinterfaced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deviceinterfaced.md)
