---
name: "thermalmonitord"
summary: "Probably watches the Mac's temperature sensors and helps the system react to heat. Apple provides no man page description."
summary_basis: inferred
path: "/usr/libexec/thermalmonitord"
kind: daemon
launchd_labels: ["com.apple.thermalmonitord"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# thermalmonitord

Probably watches the Mac's temperature sensors and helps the system react to heat. Apple provides no man page description.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/thermalmonitord)

## Is thermalmonitord a virus?

The genuine thermalmonitord is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.thermalmonitord"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/thermalmonitord`.

## Can I disable thermalmonitord?

- On an iPhone, the system watchdog forced a kernel panic after thermalmonitord did not check in for 180 seconds. The log listed a missing sensor. We found no confirmed Mac case. ([developer.apple.com](https://developer.apple.com/forums/content/attachment/a16c90e6-ebb4-416e-b47d-ac6756b7d3de), reported)
- Temperature monitoring and the response to heat would probably suffer on a Mac. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does thermalmonitord do?

It runs as root, and launchd keeps it alive. Its entitlements cover SMC sensors, hardware event monitoring, power notifications and system shutdown, which fits a thermal management role. It also links Apple's WatchdogClient framework. Crash logs from iPhones show a process of the same name reporting missing sensors to the system watchdog, but we found no source that confirms the same behavior on a Mac.

**Starts.** Restarted under conditions.

**History.** The name appears in an iPhone crash log from July 2020, on iOS 13.6; we found no source for its first macOS appearance.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0.56 s in 30 minutes, 1.13 s in the first hour after startup |
| Wakeups, idle desktop | 1678 in 30 minutes |
| Memory, login screen | 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 14, among them protected system storage (1), kernel and hardware (3). They show what it may do, not what it does.

<details><summary>All 14 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.volume.iSCHardware`

**Kernel and hardware**

- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.power.notifications`
- `com.apple.private.ppm.superclient`
- `com.apple.private.smcsensor.user-access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.systemapp.allowsShutdown`

</details>

## launchd jobs

- `com.apple.thermalmonitord` (daemon): `/System/Library/LaunchDaemons/com.apple.thermalmonitord.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [iPhone panic log attached to an Apple Developer Forums post](https://developer.apple.com/forums/content/attachment/a16c90e6-ebb4-416e-b47d-ac6756b7d3de) (Apple Developer Forums, 2020-07-23): A full iPhone log of such a panic, to compare with your own report.
2. [iPhone Kernel Panics](https://www.ifixit.com/Wiki/iPhone_Kernel_Panics) (iFixit): Explains these watchdog panics on iPhones, not Macs, with and without a missing sensor.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about thermalmonitord](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=thermalmonitord%3A%20&process=thermalmonitord) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22thermalmonitord%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
