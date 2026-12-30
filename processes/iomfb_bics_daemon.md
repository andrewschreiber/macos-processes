---
name: "IOMFB_bics_daemon"
summary: "Probably manages burn-in compensation data for Apple OLED displays, with the display framebuffer driver. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/IOMFB_bics_daemon"
kind: daemon
launchd_labels: ["com.apple.iomfb_bics_daemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IOMFB\_bics\_daemon

Probably manages burn-in compensation data for Apple OLED displays, with the display framebuffer driver. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about IOMFB\_bics\_daemon](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOMFB_bics_daemon%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOMFB_bics_daemon%3A%20&process=IOMFB_bics_daemon) |

## What it does

Launchd starts it at load as root; it offers two Mach services, control and migration, links IOMobileFramebuffer, and has private entitlements for that driver, display state, and storage hardware such as SPI NAND and NVMe. The OLED link is indirect: a December 2026 OrchardLinux m1n1 pull request, which does not mention this daemon, says the iOS display driver uses the name BICS for a hardware block and ties it to OLED burn-in compensation data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IOMFB_bics_daemon"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/IOMFB_bics_daemon`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What it can reach

- **Entitlements:** 21, among them protected system storage (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.iomfb_bics_daemon.control`, `com.apple.iomfb_bics_daemon.migration`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.iSCHardware`

**Kernel and hardware:** `com.apple.private.hid.client.event-monitor`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.QuartzCore.display-state`, `com.apple.afk.user`, `com.apple.driver.SPINandUserClient-allow`, `com.apple.private.applesepmanager.allow`, `com.apple.private.corerepair.control-boot-intent`, `com.apple.private.corerepair.xpc`, `com.apple.private.iomfb.set-block`, `com.apple.private.iomfb.set-block-client-profile`, `com.apple.private.power.notifications`, `com.apple.private.power.notifications-temp`, `com.apple.private.security.disk-device-access`, `com.apple.private.touch.eeprom.access`, `com.apple.private.xpc.launchd.ios-system-session`, `com.apple.storage.spinandd`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.iomfb_bics_daemon` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.iomfb_bics_daemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss IOMFB\_bics\_daemon

Seen it use too much CPU, or know what is missing here? [Open an issue about IOMFB\_bics\_daemon](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IOMFB_bics_daemon%3A%20&process=IOMFB_bics_daemon) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IOMFB_bics_daemon%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/iomfb_bics_daemon.md)
