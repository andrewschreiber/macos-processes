---
name: "AppleCredentialManagerDaemon"
summary: "Probably the root helper for Apple's credential manager, passing it managed settings and state for modes restricting accessories on locked devices."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleCredentialManager.framework/AppleCredentialManagerDaemon"
kind: daemon
launchd_labels: ["com.apple.AppleCredentialManagerDaemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleCredentialManagerDaemon

Probably the root helper for Apple's credential manager, passing it managed settings and state for modes restricting accessories on locked devices.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/applecredentialmanagerdaemon)

## Is AppleCredentialManagerDaemon a virus?

The genuine AppleCredentialManagerDaemon is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleCredentialManagerDaemon"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleCredentialManager.framework/AppleCredentialManagerDaemon`.

## What does AppleCredentialManagerDaemon do?

Apple does not document this daemon; its entitlements name a "device restricted mode" and a "transport restricted mode", and let it talk to the configuration profile service and a kernel driver. An emulated iOS 14 kernel log shows the kernel component publishing a USB restricted mode timeout, which supports a link to accessory security, but no source confirms what the daemon does on a Mac.

**Starts.** At startup.

**History.** The kernel component of the same name was already in macOS Sierra, and The Eclectic Light Company noted it became much more prominent in the High Sierra 10.13.1 startup log. No source found says when the daemon first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 1.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 6, among them credentials and keys (4), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 6 entitlements</summary>

**Credentials and keys**

- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.daemon.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`
- `com.apple.private.applecredentialmanager.transportrestrictedmode.configurewhilelocked.allow`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.managedconfiguration.profiled-access`

</details>

## launchd jobs

- `com.apple.AppleCredentialManagerDaemon` (daemon): `/System/Library/LaunchDaemons/com.apple.AppleCredentialManagerDaemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about AppleCredentialManagerDaemon](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleCredentialManagerDaemon%3A%20&process=AppleCredentialManagerDaemon) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleCredentialManagerDaemon%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
