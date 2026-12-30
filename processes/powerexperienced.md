---
name: "powerexperienced"
summary: "Probably manages power modes such as Low Power Mode and applies power limits elsewhere in the system. Undocumented by Apple."
summary_basis: inferred
path: "/usr/libexec/powerexperienced"
kind: daemon
launchd_labels: ["com.apple.powerexperienced"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# powerexperienced

Probably manages power modes such as Low Power Mode and applies power limits elsewhere in the system. Undocumented by Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Low Power Mode (inferred from its services and frameworks) |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about powerexperienced](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerexperienced%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerexperienced%3A%20&process=powerexperienced) |

## What it does

This Apple daemon, run as root by launchd, has Mach services for power modes, power mitigations, a power target controller and resource usage. It links LowPowerMode and PerformanceControlKit, and has entitlements for battery intelligence, smart charging and the system management controller (SMC), which suggests that it coordinates power policy.

**History.** Its logging subsystem, com.apple.powerexperienced, is already listed for macOS 15.4.1; we found no source for its first appearance.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.powerexperienced"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/powerexperienced`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What it can reach

- **Entitlements:** 16, among them kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.powerexperienced.powermitigationsmanager.service`, `com.apple.powerexperienced.powermodes`, `com.apple.powerexperienced.powermodesservice`.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.aop.hid-driver.user-client`, `com.apple.private.iokit.assertion-softwareupdate`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.PerfPowerServices.data-donation`, `com.apple.batteryintelligenced.thermalprediction-read`, `com.apple.coremedia.cameraviewfinder`, `com.apple.locationd.asmanager`, `com.apple.osintelligence.battery`, `com.apple.osintelligence.charging`, `com.apple.powerd.extendedbattery`, `com.apple.powerui.smartcharging`, `com.apple.private.applesmc.user-access`, `com.apple.private.clpc.policy`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.trial.client`

</details>

## Files

- `/System/Library/Preferences/Logging/Subsystems/com.apple.powerexperienced.plist`: Unified logging configuration, not user data. Listed for macOS 15.4.1; not checked on 27.3. ([source](https://derflounder.wordpress.com/2025/05/05/accessing-subsystem-logging-configurations-used-by-the-macos-unified-logging-on-macos-sequoia/))

## launchd jobs

- `com.apple.powerexperienced` (daemon): `/System/Library/LaunchDaemons/com.apple.powerexperienced.plist`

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

## Discuss powerexperienced

Seen it use too much CPU, or know what is missing here? [Open an issue about powerexperienced](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerexperienced%3A%20&process=powerexperienced) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerexperienced%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/powerexperienced.md)
