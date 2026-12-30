---
name: "netbiosd"
summary: "Registers this Mac's names in NetBIOS, the older Windows-style naming system, and finds other NetBIOS names on the local network."
summary_basis: documented
path: "/usr/sbin/netbiosd"
kind: daemon
launchd_labels: ["com.apple.netbiosd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# netbiosd

Registers this Mac's names in NetBIOS, the older Windows-style naming system, and finds other NetBIOS names on the local network.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_netbios

[Web page with charts](https://usesour.com/docs/macos/netbiosd)

## Why is netbiosd using so much CPU?

- Restarting a network extension that filters UDP traffic can push it above 100% CPU. An Apple engineer called this a bug in 2022 and knew of no reasonable workaround. ([developer.apple.com](https://developer.apple.com/forums/thread/700870), reported, not rechecked)
- AdGuard for Mac protection is paused, as users reported on a macOS 12 beta and macOS 13.2.1. ([github.com](https://github.com/AdguardTeam/AdguardForMac/issues/937), reported)
- It periodically searches the network to refresh the workgroup list. The man page lists options for the minimum and maximum interval. (documented)

## What you can do

- If it began when a VPN, firewall, ad blocker or other network filter was paused or restarted, report the app and macOS version to its developer and to Apple with a sysdiagnose. **Risk:** Does not stop the CPU use. A sysdiagnose contains private system details. ([developer.apple.com](https://developer.apple.com/forums/thread/700870), reported, not rechecked)
- Administrators who do not need NetBIOS names can run sudo launchctl unload -w /System/Library/LaunchDaemons/com.apple.netbiosd.plist. To undo it, replace unload with load. **Risk:** NetBIOS names stop working. Older devices that find the Mac only by that name may lose it. ([support.apple.com](https://support.apple.com/en-asia/102050), documented)

## Is netbiosd a virus?

The genuine netbiosd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.netbiosd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/netbiosd`.

## Can I disable netbiosd?

- Devices that look up the Mac only by NetBIOS name may not find it, because it stops registering and defending its names. (inferred)
- Devices known only by NetBIOS may not appear on the Mac, because their names are no longer passed to mDNSResponder. (inferred)

**Supported way to turn it off.** sudo launchctl unload -w /System/Library/LaunchDaemons/com.apple.netbiosd.plist (Apple's command for administrators; load -w turns it back on)

**`launchctl disable`** (`com.apple.netbiosd`). With System Integrity Protection on, it stayed off after two restarts. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does netbiosd do?

The names it uses depend on the services that are configured. It runs as a launchd daemon under the \_netbios user, not as root.

**Starts.** On demand.

**Connected with.** File sharing with Windows PCs (SMB), NetBIOS name, workgroup and WINS servers in Network settings.

**History.** The man page says netbiosd first appeared in Mac OS X 10.7.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 4 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 1.9 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Listening sockets:** `NetbiosDatagramServices`, `NetbiosNameServices`.
- **Network:** Exchanges NetBIOS packets with local devices. Apple's port list gives UDP 137 for the name service (WINS) and UDP 138 for the datagram service.

<details><summary>All 2 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.SystemConfiguration.SCDynamicStore-write-access`

</details>

## Files

- `/Library/Preferences/SystemConfiguration/com.apple.smb.server.plist`: Main SMB configuration, updated by system services. The man page says not to edit it by hand.
- `/System/Library/LaunchDaemons/com.apple.netbiosd.plist`: The daemon's launchd job.

## launchd jobs

- `com.apple.netbiosd` (daemon): `/System/Library/LaunchDaemons/com.apple.netbiosd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [netbiosd cpu usage \> 100% after appproxy sys extension restarted](https://developer.apple.com/forums/thread/700870) (Apple Developer Forums, 2022-02): Steps to reproduce the high CPU bug, with Apple engineers' replies.
2. [netbiosd (process) starts using a lot of CPU when pausing AdGuard](https://github.com/AdguardTeam/AdguardForMac/issues/937) (GitHub, 2021-09-16): Reports across several macOS versions, with developer comments and workarounds that did or did not help.
3. [How to disable SMB 1 or NetBIOS in macOS](https://support.apple.com/en-asia/102050) (Apple Support, 2025-03-21): Apple's steps to turn off netbiosd, verify that and undo it, plus separate SMB client and server settings.

## What is missing

How to tell normal work from a problem.

Do you know more, or did you see it misbehave? [Open an issue about netbiosd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=netbiosd%3A%20&process=netbiosd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22netbiosd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
