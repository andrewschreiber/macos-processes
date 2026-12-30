---
name: "liquiddetectiond"
summary: "Checks the Mac's USB-C ports for liquid and collects analytics. Apple's name: Liquid Detection and Corrosion Mitigation Daemon."
summary_basis: documented
path: "/System/Library/CoreServices/liquiddetectiond.app/liquiddetectiond"
kind: daemon
launchd_labels: ["com.apple.liquiddetectiond"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# liquiddetectiond

Checks the Mac's USB-C ports for liquid and collects analytics. Apple's name: Liquid Detection and Corrosion Mitigation Daemon.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Liquid detection alert on MacBook Neo, MacBook Air and MacBook Pro, USB-C ports |
| macOS versions | 14, 15, 26, 27. Not in 13. In 14 at `/System/Library/CoreServices/liquiddetectiond` |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about liquiddetectiond](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22liquiddetectiond%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=liquiddetectiond%3A%20&process=liquiddetectiond) |

## What it does

It runs as root, on all Macs with macOS Sequoia according to Howard Oakley of The Eclectic Light Company, but only some recent laptops have the sensors. He ties it to the liquid alert on recent Mac laptops.

**History.** First reported in macOS Sonoma 14.1, in 2023, as only collecting analytics. Apple documents the user alert for supported laptops with macOS Sequoia or later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.liquiddetectiond"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/liquiddetectiond.app/liquiddetectiond`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 to 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Probably the liquid alert on supported laptops, so a wet port could go unnoticed. (inferred)
- Collection of liquid detection analytics. (documented)

## Why it gets busy

- A cable is connected to a USB-C port on a laptop with liquid sensors. The logged check was very short. ([reported](https://eclecticlight.co/2025/03/13/usb-ports-on-apple-silicon-macs-accessory-security-and-liquid-detection/))

**Normal or not?** On a laptop with sensors, log entries that start with LDCM after you connect a cable are normal. Wet: 0 and liquidDetected: 0 appeared in a check that raised no alert. On a desktop Mac, the message \\"LDCM is not supported on this device\\" is expected.

## What you can do

- If the liquid alert appears and the Mac or accessory is wet, unplug the cable at both ends, shut down, and disconnect all power. Wait at least a day, check that the port looks dry, then try again. **Risk:** No Mac while it dries. Do not use heat, compressed air, swabs or rice. Charging through a wet port can corrode the pins and cause permanent damage. ([documented](https://support.apple.com/en-tm/120854))
- If nothing is wet and the alert appears every time you connect a certain cable or accessory, contact its maker, or Apple Support for an Apple USB-C product. **Risk:** The cable or accessory might be damaged. First make sure that it and the Mac are not wet. ([documented](https://support.apple.com/en-tm/120854))

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.ldcm.ldcm-server`.
- **Network:** No direct connections are known. The Eclectic Light Company saw none during liquid checks on a MacBook Pro, but could not rule out that results are sent later with other analytics data.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.iokit.IOPort.user-access`, `com.apple.iokit.IOPortFamily`, `com.apple.iokit.IOPortFeature.LDCM`, `com.apple.security.iokit-user-client-class`

</details>

## launchd jobs

- `com.apple.liquiddetectiond` (daemon): `/System/Library/LaunchDaemons/com.apple.liquiddetectiond.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Last Week on My Mac: The myth of liquid detection](https://eclecticlight.co/2025/03/16/last-week-on-my-mac-the-myth-of-liquid-detection/) (The Eclectic Light Company, 2025-03-16): Tests the claim that the daemon reports liquid damage to Apple, using laptop and desktop logs.
2. [USB ports on Apple Silicon Macs: Accessory Security and liquid detection](https://eclecticlight.co/2025/03/13/usb-ports-on-apple-silicon-macs-accessory-security-and-liquid-detection/) (The Eclectic Light Company, 2025-03-13): Shows and explains the log entries of a port check, with timing, alongside accessory security.
3. [If you see a liquid-detection alert on your MacBook Neo, MacBook Air, or MacBook Pro](https://support.apple.com/en-tm/120854) (Apple Support, 2026-11-05): Apple's list of supported laptops and drying steps; it does not name the daemon.
4. [Macs liquids detected in USB-C ports](https://9to5mac.com/2023/11/03/macs-liquids-detected-in-usb-c-ports/) (9to5Mac, 2023-11-03): The early report, and the source of the disputed claim about repair eligibility.
5. [Mac Liquid Detection](https://mjtsai.com/blog/2024/01/09/mac-liquid-detection/) (Michael Tsai, 2024-01-09): Quotes the first report; a reader comment argues for an electrical safety purpose.

## Not known yet

- A supported way to turn it off
- Its files on disk

## Discuss liquiddetectiond

Seen it use too much CPU, or know what is missing here? [Open an issue about liquiddetectiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=liquiddetectiond%3A%20&process=liquiddetectiond) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22liquiddetectiond%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/liquiddetectiond.md)
