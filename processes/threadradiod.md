---
name: "threadradiod"
summary: "Runs the Mac's side of Thread, a low-power mesh network for some smart home accessories, using the built-in Thread radio."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreThreadRadio.framework/threadradiod"
kind: daemon
launchd_labels: ["com.apple.threadradiod"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# threadradiod

Runs the Mac's side of Thread, a low-power mesh network for some smart home accessories, using the built-in Thread radio.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/threadradiod)

## Why it gets busy

- HomeKit using Matter accessories over Thread, currently its only user according to a researcher. ([github.com](https://github.com/JJTech0130/pythreadradio), reported)

**Normal or not?** It starts on demand, not at boot, and the system may stop it when it is idle and memory is low, so its absence is normal. Observed on macOS 27.0.1.

## What you can do

- Quit the Home app; a researcher says the daemon will then likely stop. **Risk:** No accessory control from the Home app on this Mac until you reopen it. ([github.com](https://github.com/JJTech0130/pythreadradio), reported)

## Is threadradiod a virus?

The genuine threadradiod is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.threadradiod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreThreadRadio.framework/threadradiod`.

## Can I disable threadradiod?

- Probably the Mac's own radio link to Thread accessories; those reached through a home hub or another Thread border router may not depend on it. (inferred)

## What does threadradiod do?

One researcher describes it as a modified OpenThread daemon that runs as root, launched when a program connects to its Mach service, com.apple.wpantund.xpc, and holding entitlements for Thread network credentials, Bluetooth and Wi-Fi. On an M6 Mac mini with Apple's N1 wireless chip, it opened its own channel to the Thread radio code in the chip's Bluetooth firmware.

**Starts.** On demand.

**Connected with.** Home app, Matter accessories that use Thread.

**History.** No source found says when it first appeared. In June 2024, press reports said M3 Macs contained a Thread radio that Apple had not announced.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 31, among them credentials and keys (2), kernel and hardware (5), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.wpantund.xpc`.
- **Network:** It is built to use the Thread radio, which is separate from Wi-Fi. Its entitlements also allow incoming and outgoing connections and multicast, but no source found describes any internet traffic.

<details><summary>All 31 entitlements</summary>

**Credentials and keys**

- `com.apple.private.keychain.performance_impacting_api`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.developer.driverkit.userclient-access`
- `com.apple.iokit.powerdxpc`
- `com.apple.private.iokit.darkwake-control`
- `com.apple.private.iokit.powersource-control`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.networking.manage-thread-network-credentials`
- `com.apple.developer.networking.multicast`
- `com.apple.private.threadnetwork`
- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `com.apple.DiagnosticExtensions.extension`
- `com.apple.bluetooth.system`
- `com.apple.developer.hardened-process`
- `com.apple.private.application-service-browse`
- `com.apple.private.ckks`
- `com.apple.private.corewifi`
- `com.apple.private.corewifi-xpc`
- `com.apple.private.followup`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.runningboard.assertions.webkit`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.srp-mdns-proxy.proxy`
- `com.apple.symptom_diagnostics.report`
- `com.apple.wifi.manager-access`
- `platform-application`

</details>

## launchd jobs

- `com.apple.threadradiod` (daemon): `/System/Library/LaunchDaemons/com.apple.threadradiod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Meet N1: Apple's wireless chip](https://almamatertech.com/notes/n1-1-meet-n1/) (Almamater Technologies, 2026-10-21): Logs and the launchd job showing how the daemon starts and opens its N1 channel.

## What is missing

A supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about threadradiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=threadradiod%3A%20&process=threadradiod) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22threadradiod%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
