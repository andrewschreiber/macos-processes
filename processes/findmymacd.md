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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Find My Mac, Activation Lock |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about FindMyMacd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyMacd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyMacd%3A%20&process=FindMyMacd) |

## What it does

Its launchd job is com.apple.findmymacd, its program sits in Apple's private FindMyMac framework, and its entitlements also cover the recovery boot mode and device activation. It links Apple's disk management and activation frameworks, but no Apple page or man page describing it was found, so its exact duties are not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.FindMyMacd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FindMyMac.framework/Resources/FindMyMacd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Find My Mac actions that need root, such as remote locking. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> See All \> Find My Mac. Turning it off needs the Apple Account password, removes Activation Lock, and is not confirmed to stop the process.

## What it can reach

- **Entitlements:** 10, among them credentials and keys (2), kernel and hardware (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.findmymacd`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`, `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`

**Kernel and hardware:** `com.apple.private.iokit.assertonbattery`, `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.security.nvram.fmm`, `com.apple.private.security.nvram.recovery-boot-mode`

**Other:** `com.apple.mobileactivationd.spi`, `com.apple.private.admin.writeconfig`, `com.apple.private.findmymac.locking`, `com.apple.private.findmymacd.spi`

</details>

## launchd jobs

- `com.apple.findmymacd` (daemon): `/System/Library/LaunchDaemons/com.apple.findmymac.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FindMyMacd

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyMacd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyMacd%3A%20&process=FindMyMacd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyMacd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmymacd.md)
