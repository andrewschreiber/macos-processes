---
name: "com.apple.AppleUserHIDDrivers"
summary: "Apple's driver extension for standard input devices such as USB mice and keyboards, passing their reports to macOS as input events."
summary_basis: reported
path: "/System/Library/DriverExtensions/com.apple.AppleUserHIDDrivers.dext/com.apple.AppleUserHIDDrivers"
kind: driver
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.AppleUserHIDDrivers

Apple's driver extension for standard input devices such as USB mice and keyboards, passing their reports to macOS as input events.

| | |
|---|---|
| Kind | driver |
| Runs as | \_driverkit |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | USB mice, USB keyboards, Game controllers, Virtual keyboards made by input apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.AppleUserHIDDrivers](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AppleUserHIDDrivers%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AppleUserHIDDrivers%3A%20&process=com.apple.AppleUserHIDDrivers) |

## What it does

This DriverKit extension runs as a user process, not in the kernel, and one copy can serve several devices. User logs show it hosting AppleUserUSBHostHIDDevice, which attaches to USB input devices, and AppleUserHIDEventDriver, which handles their events; its entitlements cover HID devices, HID event services and USB transport.

**History.** It has existed since at least macOS Catalina: a macOS 10.15.3 panic log posted in March 2020 shows its shortened process name.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleUserHIDDrivers"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/com.apple.AppleUserHIDDrivers.dext/com.apple.AppleUserHIDDrivers`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1 to 1.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Input from the devices it drives would probably stop until it runs again. (inferred)
- If the driver crashes repeatedly, the whole Mac panics with the message that it "has crashed too many times". ([reported](https://github.com/ankitects/anki/issues/4285))

## Why it gets busy

- A connected keyboard. One Ultimate Hacking Keyboard owner saw 6 to 10% CPU use on Big Sur and Monterey until unplugging it. ([reported](https://github.com/UltimateHackingKeyboard/firmware/issues/428))
- Moving a mouse. One Apple Community user reported high CPU use with a wireless Mac mouse. ([reported](https://web.archive.org/web/20261116233940/https://discussions.apple.com/thread/252272393), not rechecked)

**Normal or not?** The load should follow a device. In one report, constant CPU use dropped almost at once when a keyboard was unplugged, which pointed to that keyboard and not to macOS alone.

## What you can do

- Unplug USB input devices one at a time while watching this process in Activity Monitor. If the load drops, the last one removed is the likely trigger. **Risk:** You lose the unplugged device, so keep another way to control the Mac. ([inferred](https://github.com/UltimateHackingKeyboard/firmware/issues/428))
- For an Ultimate Hacking Keyboard with firmware 8.10.10 to 8.10.12, try newer firmware. One user reported that a 9.0.0 test build cut CPU use from about 17% to 0.9%. **Risk:** Based on a few user reports about test builds; not confirmed for the final release. ([reported](https://github.com/UltimateHackingKeyboard/firmware/issues/390))
- If the Mac panics with an 8BitDo Micro controller on USB-C while Anki is open, use Bluetooth or close Anki. **Risk:** Not a confirmed fix; based on one user's early tests. ([reported](https://forums.ankiweb.net/t/anki-interfering-with-mac-hid-restart-crashing/65447))

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (6). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.developer.driverkit`, `com.apple.developer.driverkit.builtin`, `com.apple.developer.driverkit.family.hid.device`, `com.apple.developer.driverkit.family.hid.eventservice`, `com.apple.developer.driverkit.transport.hid`, `com.apple.developer.driverkit.transport.usb`

**Other:** `com.apple.private.enable-coredump-on-panic`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\]: macOS 27.3: CustomShortcut dropped by virtual HID keyboard's zero-delay tap() (HoldShortcut works reliably)](https://github.com/AprilNEA/OpenLogi/issues/2842) (GitHub, 2026-12-15): Shows this driver attached to a virtual keyboard on macOS 27.3, with a theory about dropped key presses.
2. [macOS IOUserServer/AppleUserHIDDrivers panic](https://github.com/ankitects/anki/issues/4285) (GitHub, 2025-08-23): Panic reports from several Macs on macOS 15, with triggers and panic strings. No confirmed cause.
3. [Anki Interfering with Mac HID. Restart & Crashing](https://forums.ankiweb.net/t/anki-interfering-with-mac-hid-restart-crashing/65447) (Anki Forums, 2025-08-09): First-hand account of the USB-C game controller panic and the Bluetooth workaround.
4. [\`com.apple.AppleUserHIDDrivers\` using ~10% CPU on macOS Monterey](https://github.com/UltimateHackingKeyboard/firmware/issues/414) (GitHub, 2021-10-27): Reports the load on an Intel and an M1 Mac, and compares firmware builds to find where it begins.
5. [Ultimate Hacking Keyboard firmware issue \#390](https://github.com/UltimateHackingKeyboard/firmware/issues/390) (GitHub, 2021): Mainly a KVM switch problem, traced to a keyboard firmware change. Two users report lower CPU use with test builds.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss com.apple.AppleUserHIDDrivers

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.AppleUserHIDDrivers](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.AppleUserHIDDrivers%3A%20&process=com.apple.AppleUserHIDDrivers) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.AppleUserHIDDrivers%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.appleuserhiddrivers.md)
