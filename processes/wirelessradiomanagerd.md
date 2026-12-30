---
name: "WirelessRadioManagerd"
summary: "Manages the policy that lets the Mac's radios, such as Wi-Fi and Bluetooth, work side by side."
summary_basis: documented
path: "/usr/sbin/WirelessRadioManagerd"
kind: daemon
launchd_labels: ["com.apple.WirelessRadioManager"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WirelessRadioManagerd

Manages the policy that lets the Mac's radios, such as Wi-Fi and Bluetooth, work side by side.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Wi-Fi, Bluetooth, AirDrop, AirPlay, Handoff |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WirelessRadioManagerd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WirelessRadioManagerd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WirelessRadioManagerd%3A%20&process=WirelessRadioManagerd) |

## What it does

Apple's man page says not to run it directly; launchd runs it as root, with two Mach services, com.apple.WirelessRadioManager and com.apple.WirelessCoexManager. Its entitlements and frameworks also cover Thread, cellular and peer-to-peer Wi-Fi, which suggests it takes input from all of these, but Apple does not describe the details.

**History.** The German Mac blog Sir Apfelot says it was introduced in 2015 with OS X 10.11 El Capitan. The man page in macOS 27.3 is dated July 31, 2019.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.WirelessRadioManagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/WirelessRadioManagerd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What it can reach

- **Entitlements:** 18, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.WirelessCoexManager`, `com.apple.WirelessRadioManager`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Other:** `com.apple.AudioAccessoryServices`, `com.apple.CommCenter.fine-grained`, `com.apple.bluetooth.system`, `com.apple.private.corewifi-xpc`, `com.apple.private.corewifi.internal`, `com.apple.private.ctr.thread`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.symptom_analytics.query`, `com.apple.symptom_analytics.refresh`, `com.apple.symptom_analytics.setwatchpoint`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.ucm`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## launchd jobs

- `com.apple.WirelessRadioManager` (daemon): `/System/Library/LaunchDaemons/com.apple.WirelessRadioManager-osx.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Was ist WirelessRadioManagerd und warum läuft dieser Prozess auf meinem Mac?](https://www.sir-apfelot.de/was-ist-wirelessradiomanagerd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-59675/) (sir-apfelot.de, 2024-05-28): German explainer whose author saw almost no CPU use during an AirDrop transfer on macOS Sonoma.

## Not known yet

- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss WirelessRadioManagerd

Seen it use too much CPU, or know what is missing here? [Open an issue about WirelessRadioManagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WirelessRadioManagerd%3A%20&process=WirelessRadioManagerd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WirelessRadioManagerd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wirelessradiomanagerd.md)
