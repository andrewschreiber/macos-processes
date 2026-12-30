---
name: "powerd"
summary: "Manages energy preferences and is involved in sleep, scheduled wake events, battery status and power modes."
summary_basis: documented
path: "/System/Library/CoreServices/powerd.bundle/powerd"
kind: daemon
launchd_labels: ["com.apple.powerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# powerd

Manages energy preferences and is involved in sleep, scheduled wake events, battery status and power modes.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Battery settings, Energy settings on desktop Macs, Low Power Mode, Sleep and scheduled wake, pmset command |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about powerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerd%3A%20&process=powerd) |

## What it does

launchd runs it as root and keeps it alive, and its Mach services cover power management control and Low Power Mode. In pmset output, powerd can appear as the process preventing sleep while the display is on, even when another app keeps the display awake.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.powerd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/powerd.bundle/powerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.4 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.44 s in the first hour after startup |
| Wakeups, idle desktop | 234 in 30 minutes |
| Memory, login screen | 2.6 MB (4 runs) |
| CPU time, minimal VM image | 0.19 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Sleep timers, power modes and other energy preferences would probably not be applied or updated. (inferred)
- Apps and tools using its power management services would probably lose contact until launchd restarts it. (inferred)

## Why it gets busy

- Wake schedule entries. Users in a Big Sur beta thread saw constant high CPU use. One log showed com.apple.powermanagement.wakeschedule. One user said removing three scheduled entries had fixed it so far. ([reported](https://developer.apple.com/forums/thread/659747))
- A connected UPS. One 2020 log study found that UPS polling, which involves powerd, continues during sleep. ([reported](https://eclecticlight.co/2020/06/20/how-your-mac-may-talk-in-its-sleep-thanks-to-hid/))

**Normal or not?** "Sleep prevented by powerd" while the display is on is not a fault by itself. If the display never sleeps, run pmset -g assertions to find the app responsible.

## What you can do

- If the Mac will not sleep, run pmset -g assertions and quit the app that prevents display sleep, not powerd. **Risk:** Ends the app's current work, such as a call, playback or a download. ([reported](https://batsov.com/articles/2026/12/15/why-wont-my-mac-go-to-sleep/))
- If powerd uses high CPU constantly, clear scheduled power events with sudo pmset schedule cancelall. One user said this brought CPU use back to normal. **Risk:** Removes all scheduled power events, including needed ones. ([reported](https://developer.apple.com/forums/thread/659747))
- If a repeating schedule is involved, clear it with sudo pmset repeat cancel. **Risk:** Cancels repeating sleep, shutdown, wake and power on events, so note them first. ([reported](https://developer.apple.com/forums/thread/659747), not rechecked)

## What it can reach

- **Entitlements:** 21, among them protected system storage (1), security controls (1), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.PowerManagement.control`, `com.apple.iokit.powerdxpc`, `com.apple.powerd.lowpowermode`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.VM`

**Security controls:** `com.apple.private.security.bootpolicy`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`, `com.apple.private.iokit.rootdomain-set-property`, `com.apple.private.iokit.soc-limit`, `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.PerfPowerTelemetry.data-donation`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.mobileactivationd.spi`, `com.apple.osintelligence.inactivity`, `com.apple.powerui.bdcdata`, `com.apple.private.SkyLight.displaypowercontrol`, `com.apple.private.applesmc.user-access`, `com.apple.private.powersource-read`, `com.apple.private.powersource-write-all`, `com.apple.private.ppm.superclient`, `com.apple.private.vfs.setsize`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.timed`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.PowerManagement.plist`: System-wide energy settings, changed by both pmset and System Settings. ([source](https://keith.github.io/xcode-man-pages/pmset.1.html))
- `/Library/Preferences/SystemConfiguration/com.apple.AutoWake.plist`: Scheduled power on and off events. ([source](https://keith.github.io/xcode-man-pages/pmset.1.html))

## Management profile keys

- `com.apple.EnergySaver.desktop.ACPower (payload type com.apple.MCX)`: Sets Energy Saver options for desktop Macs, such as system, display and disk sleep timers. ([source](https://developer.apple.com/documentation/devicemanagement/energysaver.md))
- `com.apple.EnergySaver.portable.BatteryPower (payload type com.apple.MCX)`: Sets Energy Saver options for laptops on battery; com.apple.EnergySaver.portable.ACPower covers AC power. ([source](https://developer.apple.com/documentation/devicemanagement/energysaver.md))
- `com.apple.EnergySaver.desktop.Schedule (payload type com.apple.MCX)`: Schedules turning the Mac on or off. ([source](https://developer.apple.com/documentation/devicemanagement/energysaver.md))

## launchd jobs

- `com.apple.powerd` (daemon): `/System/Library/LaunchDaemons/com.apple.powerd.plist`

## Security history

- [CVE-2020-10007](https://support.apple.com/en-us/HT211931), fixed in macOS Big Sur 11.0.1: A malicious application may be able to determine kernel memory layout. Apple names the component Power Management, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple macOS powerd Uninitialized Memory Information Disclosure Vulnerability](https://zerodayinitiative.com/advisories/ZDI-20-1395) (Zero Day Initiative, 2020-12-04): Ties CVE-2020-10007 to powerd, which Apple's advisory lists only as Power Management.
2. [Big Sur powerd process constant CPU 100%](https://developer.apple.com/forums/thread/659747) (Apple Developer Forums, 2020-09): Thread about constant CPU use, with a Console log and user workarounds.
3. [Why Won't My Mac Go to Sleep](https://batsov.com/articles/2026/12/15/why-wont-my-mac-go-to-sleep/) (batsov.com, 2026-12-15): Traces a sleep block naming powerd to a stuck assertion in the Phone app.
4. [How your Mac may talk in its sleep thanks to HID](https://eclecticlight.co/2020/06/20/how-your-mac-may-talk-in-its-sleep-thanks-to-hid/) (The Eclectic Light Company, 2020-06-20): Shows powerd and ioupsd log entries on a sleeping Mac with a UPS.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss powerd

Seen it use too much CPU, or know what is missing here? [Open an issue about powerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerd%3A%20&process=powerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/powerd.md)
