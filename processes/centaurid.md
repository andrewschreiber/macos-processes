---
name: "centaurid"
summary: "Starts and manages Apple's N1 chip, which handles Wi-Fi, Bluetooth and Thread, and sends it firmware during startup."
summary_basis: reported
path: "/usr/libexec/centaurid"
kind: daemon
launchd_labels: ["com.apple.centaurid"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# centaurid

Starts and manages Apple's N1 chip, which handles Wi-Fi, Bluetooth and Thread, and sends it firmware during startup.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Wi-Fi, Bluetooth, Thread |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about centaurid](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22centaurid%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=centaurid%3A%20&process=centaurid) |

## What it does

Independent researchers logged an M6 Mac mini on macOS 27.0.1 and saw the chip go from a ROM state to running after the firmware was sent; they found that centaurid does not check the firmware manifest's signature itself, and concluded that the chip does. Its frameworks and entitlements suggest that it also decodes chip crash logs and writes diagnostic reports.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.centaurid"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/centaurid`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- On a Mac with the N1 chip, Wi-Fi, Bluetooth and Thread would probably not come up after a startup. (inferred)

## Why it gets busy

- Mac startup, when it sends the firmware package (about 30 MB on the M6 Mac mini studied). ([reported](https://almamatertech.com/notes/n1-1-meet-n1/))
- Probably a wireless chip crash, because it links a crash log decoder and may write diagnostic logs. (inferred)

## What it can reach

- **Entitlements:** 11, among them credentials and keys (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.centaurid.xpc`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.developer.driverkit.userclient-access`, `com.apple.private.kernel.global-proc-info`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.TapToRadarKit.service-access`, `com.apple.bluetooth.system`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.private.applecentaurimanager.user-access`, `com.apple.private.osanalytics.write-logs.allow`, `com.apple.private.usernotifications.bundle-identifiers`

</details>

## Files

- `/System/Volumes/Preboot/<volume>/restore/Firmware/t2026macG2/Release/ftab.bin`: N1 firmware package on an M6 Mac mini with macOS 27.0.1; the path may differ on other models. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))
- `/System/Volumes/Preboot/<volume>/boot/<hash>/usr/standalone/firmware/Centauri/ftab.bin`: Another location of the package on the same Mac. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))
- `/System/Volumes/iSCPreboot/SFR/current/Centauri/ftab.bin`: Where centaurid first looks for firmware personalized for the Mac; empty on the same Mac. ([source](https://almamatertech.com/notes/n1-1-meet-n1/))

## launchd jobs

- `com.apple.centaurid` (daemon): `/System/Library/LaunchDaemons/com.apple.centaurid.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Shows the N1 startup log, firmware package layout and how macOS talks to the chip.
2. [How bluetoothd boots and owns the N1, and what a transport override does to it](https://github.com/themmm/geekbridge-phone/issues/3) (GitHub, 2026-11-27): Separates the jobs of centaurid and bluetoothd, from a static reading of the binaries.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss centaurid

Seen it use too much CPU, or know what is missing here? [Open an issue about centaurid](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=centaurid%3A%20&process=centaurid) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22centaurid%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/centaurid.md)
