---
name: "AppleCentauriAlpha"
summary: "Wi-Fi driver for Macs with Apple's N1 wireless chip, running outside the kernel and presenting the chip as network interfaces."
summary_basis: reported
path: "/System/Library/DriverExtensions/AppleCentauriAlpha.dext/AppleCentauriAlpha"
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

# AppleCentauriAlpha

Wi-Fi driver for Macs with Apple's N1 wireless chip, running outside the kernel and presenting the chip as network interfaces.

| | |
|---|---|
| Kind | driver |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Wi-Fi, AirDrop (direct Wi-Fi link), Apple N1 wireless chip |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AppleCentauriAlpha](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriAlpha%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriAlpha%3A%20&process=AppleCentauriAlpha) |

## What it does

A published teardown says N1 has three drivers, each its own DriverKit process; the other two handle Bluetooth with Thread, and chip startup and control. The Wi-Fi service airportd holds this driver open and answers apps that use CoreWLAN.

**History.** The first macOS version with it is not known yet; a teardown dated October 21, 2026 describes it on an M6 Mac mini with macOS 27.0.1.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.driver.AppleCentauriAlpha"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/AppleCentauriAlpha.dext/AppleCentauriAlpha`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Wi-Fi on an N1 Mac would probably stop. ([inferred](https://almamatertech.com/notes/n1-1-meet-n1/))
- AirDrop would probably be affected, because it builds on Apple Wireless Direct Link. ([inferred](https://almamatertech.com/notes/n1-1-meet-n1/))

**Supported way to turn it off.** Turn Wi-Fi off in System Settings \> Wi-Fi. No source says whether the driver process also exits.

## What it can reach

- **Entitlements:** 10, among them kernel and hardware (6). They show what it may do, not what it does.
- **Network:** On the Mac in the teardown, its interfaces were en1 for ordinary traffic, awdl0 for Apple Wireless Direct Link and nan0 for Wi-Fi Aware. No source found describes connections of its own.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.developer.driverkit`, `com.apple.developer.driverkit.transport.afk`, `com.apple.developer.driverkit.transport.pci`, `com.apple.private.corecaptureclient.driverkit`, `com.apple.private.driverkit.driver-launch-configuration`, `com.apple.private.wifi.driverkit`

**Other:** `com.apple.driver.centauri.publish`, `com.apple.private.custom-coredump-location`, `com.apple.private.enable-coredump-on-panic`, `com.apple.security.app-sandbox`

</details>

## Files

- `/System/Library/DriverExtensions/AppleCentauriAlpha.dext/Info.plist`: The driver's settings file, part of macOS, listing the Wi-Fi interfaces it creates. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Explains N1's three functions, their drivers and daemons, and how macOS starts the chip, with logs.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process

## Discuss AppleCentauriAlpha

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleCentauriAlpha](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCentauriAlpha%3A%20&process=AppleCentauriAlpha) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCentauriAlpha%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/applecentaurialpha.md)
