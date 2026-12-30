---
name: "FindMyMacd"
summary: "Probably the root daemon behind Find My Mac; it appears to handle privileged parts, such as locking and NVRAM state."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FindMyMac.framework/Resources/FindMyMacd"
kind: daemon
launchd_labels: ["com.apple.findmymacd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FindMyMacd

Probably the root daemon behind Find My Mac; it appears to handle privileged parts, such as locking and NVRAM state.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/findmymacd)

## Is FindMyMacd a virus?

The genuine FindMyMacd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.FindMyMacd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FindMyMac.framework/Resources/FindMyMacd`.

## Can I disable FindMyMacd?

- Probably Find My Mac actions that need root, such as remote locking. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All \> Find My Mac. Turning it off needs the Apple Account password, removes Activation Lock, and is not confirmed to stop the process.

## What does FindMyMacd do?

Its launchd job is com.apple.findmymacd, its program sits in Apple's private FindMyMac framework, and its entitlements also cover the recovery boot mode and device activation. It links Apple's disk management and activation frameworks, but no Apple page or man page describing it was found, so its exact duties are not confirmed.

**Starts.** On demand.

**Connected with.** Find My Mac, Activation Lock.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 10, among them credentials and keys (2), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.findmymacd`.

<details><summary>All 10 entitlements</summary>

**Credentials and keys**

- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Kernel and hardware**

- `com.apple.private.iokit.assertonbattery`
- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.security.nvram.fmm`
- `com.apple.private.security.nvram.recovery-boot-mode`

**Other**

- `com.apple.mobileactivationd.spi`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.findmymac.locking`
- `com.apple.private.findmymacd.spi`

</details>

## launchd jobs

- `com.apple.findmymacd` (daemon): `/System/Library/LaunchDaemons/com.apple.findmymac.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FindMyMacd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyMacd%3A%20&process=FindMyMacd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyMacd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
