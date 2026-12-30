---
name: "gamecontrollerd"
summary: "Shares connected game controllers among apps that use Apple's GameController framework."
summary_basis: documented
path: "/usr/libexec/gamecontrollerd"
kind: daemon
launchd_labels: ["com.apple.GameController.gamecontrollerd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# gamecontrollerd

Shares connected game controllers among apps that use Apple's GameController framework.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_gamecontrollerd

[Web page with charts](https://usesour.com/docs/macos/gamecontrollerd)

## Why it gets busy

- A user reports that it appears when Chrome or an Electron app such as Slack starts, even without a game running. ([discussions.apple.com](https://web.archive.org/web/20261116195148/https://discussions.apple.com/thread/252046047), reported, not rechecked)
- Probably a connected controller in active use. (inferred)

## Is gamecontrollerd a virus?

The genuine gamecontrollerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.GameController.gamecontrollerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/gamecontrollerd`.

## Can I disable gamecontrollerd?

- Apps that use the GameController framework probably lose controller input. (inferred)
- Controller vibration in those apps probably stops. (inferred)

**`launchctl disable`** (`com.apple.GameController.gamecontrollerd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does gamecontrollerd do?

launchd runs it under its own account, \_gamecontrollerd, with separate services for apps, drivers, haptics and a system button. Its entitlements cover Bluetooth, protected input devices and showing the screenshot interface, and the man page says it has no configuration options and users should not run it by hand.

**Starts.** On demand.

**Connected with.** Game controllers connected by Bluetooth or USB, System Settings \> Game Controllers, Games and apps that use the GameController framework, Controller buttons set to take screenshots or record gameplay.

**History.** The man page says it was introduced in Mac OS X 10.9 Mavericks.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 0.24 s in the first hour after startup |
| Wakeups, idle desktop | 390 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, photos, `kTCCServiceSystemPolicyDesktopFolder`.
- **Entitlements:** 22, among them private user data (1), credentials and keys (1), kernel and hardware (4), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.GameController.gamecontrollerd`, `com.apple.GameController.gamecontrollerd.agent`, `com.apple.GameController.gamecontrollerd.app`.

<details><summary>All 22 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-interface-rematch`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.client.service-protected`

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.security.network.server`

**Other**

- `application-identifier`
- `com.apple.accessibility.api`
- `com.apple.application-identifier`
- `com.apple.bluetooth.system`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.game-controller.GCResource`
- `com.apple.private.game-controller.dynamic-device-manager`
- `com.apple.private.gamecontroller.config.client`
- `com.apple.private.replay-kit`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.screenshotservices.ssuiservice.showscreenshotui`
- `com.apple.security.device.bluetooth`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.springboard.CFUserNotification`

</details>

## Files

- `~/Library/Preferences/com.apple.GameController.plist`: The user's game controller settings, which the man page says not to edit directly.

## launchd jobs

- `com.apple.GameController.gamecontrollerd` (daemon): `/System/Library/LaunchDaemons/com.apple.GameController.gamecontrollerd.plist`

## Security history

- [CVE-2024-44265](https://support.apple.com/en-us/121564), fixed in macOS Sequoia 15.1: An attacker with physical access can input Game Controller events to apps running on a locked device. Apple names the component Game Controllers, not this process.

## Discussion elsewhere

1. [Why does a gamecontrollerd process run when I download Brave](https://community.brave.app/t/why-does-a-gamecontrollerd-process-run-when-i-download-brave/197664) (Brave Community, 2021-01-20): Two users saw ReiKey flag it as a keyboard listener, with no answer.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about gamecontrollerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=gamecontrollerd%3A%20&process=gamecontrollerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22gamecontrollerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
