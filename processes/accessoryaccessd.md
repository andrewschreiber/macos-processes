---
name: "accessoryaccessd"
summary: "Manages exclusive access to USB accessories for the AccessoryAccess framework, which lets apps such as virtual machine hosts claim them."
summary_basis: documented
path: "/System/Library/Frameworks/AccessoryAccess.framework/Resources/accessoryaccessd"
kind: daemon
launchd_labels: ["com.apple.accessoryaccessd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# accessoryaccessd

Manages exclusive access to USB accessories for the AccessoryAccess framework, which lets apps such as virtual machine hosts claim them.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | USB passthrough to virtual machines, Virtual Machine Accessories menu bar item, Virtualization apps such as UTM, Tart and MacVisor |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about accessoryaccessd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryaccessd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryaccessd%3A%20&process=accessoryaccessd) |

## What it does

launchd starts this root daemon on demand, and apps reach it only through the framework, which requires the com.apple.developer.accessory-access.usb entitlement. Apps register interest in certain USB devices, a person picks the app in a menu bar item, and developers report that the daemon then becomes the device's exclusive owner.

**History.** Apple lists AccessoryAccess as available from macOS 27.0, and the macOS 27 release notes list fixes for its use inside App Sandbox and a macOS virtual machine.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessoryaccessd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/AccessoryAccess.framework/Resources/accessoryaccessd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Apps using AccessoryAccess would probably be unable to claim USB devices, including for virtual machine passthrough. (inferred)

## Why it gets busy

**Normal or not?** Apple shows the menu bar icon appearing when a matching USB device is connected and an interested app is running. A drive attached to a virtual machine is unmounted from the Mac until released.

## What you can do

- If a virtual machine app holds a USB device missing from the Mac, open Virtual Machine Accessories in the menu bar and choose Use with this Mac. **Risk:** The virtual machine loses the device. ([reported](https://github.com/openai/tart/pull/1419))
- For developers: if opening a USB device fails with kIOReturnNoDevice after a grant, release the cached IOUSBLib device interface and create a new one from the same io\_service. **Risk:** One reporter's workaround; libusb needs a code change, and the reporter says its master branch also needs locking changes. ([reported](https://github.com/libusb/libusb/issues/1996))

## What it can reach

- **Entitlements:** 4, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessoryaccessd`, `com.apple.private.accessoryaccess.ui-agent`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.get-identity-for-credential`

**Other:** `com.apple.private.usb.capture`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.accessoryaccessd` (daemon): `/System/Library/LaunchDaemons/com.apple.accessoryaccessd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [darwin: open fails with kIOReturnNoDevice after macOS 27 AccessoryAccess grant (stale device interface)](https://github.com/libusb/libusb/issues/1996) (GitHub, 2026-11-23): Explains why a USB device fails to open after a grant, with error codes and a proposed patch.
2. [Expand the capabilities of your Virtualization app](https://developer.apple.com/videos/play/wwdc2026/224/) (Apple Developer, 2026): Apple demonstrates the menu and attaching and releasing a USB drive.
3. [\[Request\]: Support for sharing USB or SDcard from Host to Container](https://github.com/apple/container/issues/640) (GitHub, 2026-09-14): A commenter describes why a background runtime outside the app cannot use an assigned device.
4. [AAUSBAccessoryManager](https://developer.apple.com/documentation/accessoryaccess/aausbaccessorymanager.md) (Apple Developer): Apple's reference for the main class, including the entitlement and Dock app requirement.
5. [Pass USB devices through to VMs on macOS 27](https://github.com/openai/tart/pull/1419) (GitHub, 2026-11-07): Covers the menu rows, how macOS remembers one app per device, and entitlement limits.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- What it connects to
- Its files on disk

## Discuss accessoryaccessd

Seen it use too much CPU, or know what is missing here? [Open an issue about accessoryaccessd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryaccessd%3A%20&process=accessoryaccessd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryaccessd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/accessoryaccessd.md)
