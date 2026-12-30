---
name: "UniversalControl"
summary: "Lets one keyboard and one mouse or trackpad work across a Mac and nearby Macs or iPads."
summary_basis: documented
path: "/System/Library/CoreServices/UniversalControl.app/Contents/MacOS/UniversalControl"
kind: agent
launchd_labels: ["com.apple.ensemble"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UniversalControl

Lets one keyboard and one mouse or trackpad work across a Mac and nearby Macs or iPads.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/universalcontrol)

## Why it gets busy

- Another Mac or iPad is linked. The process then exchanges input, sync, drag and clipboard events with it. ([eclecticlight.co](https://eclecticlight.co/2022/06/06/inside-universal-control/), reported)

## What you can do

- Check every device: same Apple Account with two-factor authentication, Bluetooth, Wi-Fi and Handoff on, within 10 meters, and no cellular or internet connection sharing. **Risk:** Cuts off devices that use connection sharing. ([support.apple.com](https://support.apple.com/en-us/102459), documented)
- Check whether a VPN, other security software, or a firewall blocking all incoming connections is interfering. **Risk:** Pausing a VPN or changing the firewall lowers protection; restore it afterward. Ask IT first on a managed Mac. ([support.apple.com](https://support.apple.com/en-us/102459), documented)
- Turn Universal Control off in System Settings \> Displays \> Advanced, restart each device, then turn it back on. **Risk:** Linked devices disconnect; unsaved work can be lost. ([support.apple.com](https://support.apple.com/en-us/102459), documented)
- If the link is stuck, quit UniversalControl; a repair tool's developer says macOS starts it again. **Risk:** Drops the link and may break a drag between devices. Not an Apple procedure. ([github.com](https://github.com/nvsd/uc-status), reported)

## Is UniversalControl a virus?

The genuine UniversalControl is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.universalcontrol"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UniversalControl.app/Contents/MacOS/UniversalControl`.

## Can I disable UniversalControl?

- This Mac's keyboard, mouse or trackpad can no longer be shared with nearby Macs and iPads. (inferred)
- Dragging items between linked devices stops working. (inferred)

**Supported way to turn it off.** System Settings \> Displays \> Advanced: turn off "Allow your pointer and keyboard to move between any nearby Mac or iPad."

## What does UniversalControl do?

A per-user agent, started by the launchd job com.apple.ensemble. Apple's man page says it has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** Universal Control, System Settings \> Displays, Link Keyboard and Mouse in Control Center, Handoff.

**History.** First appeared as a beta in macOS 12.3, with the full release in macOS 12.4 and iPadOS 15.4.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 18, among them private user data (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.ensemble`, `com.apple.ensemble.dragserver`.
- **Network:** Connects to nearby Macs and iPads on the same Apple Account, with Bluetooth and Wi-Fi required. Logs published by The Eclectic Light Company show input events traveling over AWDL, Apple's direct Wi-Fi link. An iPad can also connect by USB.

<details><summary>All 18 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.private.hid.client.admin`
- `com.apple.private.hid.client.event-dispatch`

**Other**

- `com.apple.CompanionLink`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.nearbyinteraction.background`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.writer`
- `com.apple.private.nearbyinteraction.device-presence`
- `com.apple.private.nearbyinteraction.privileged`
- `com.apple.private.skylight.universal-control`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.wifi.join_history`
- `com.apple.wifi.peer_traffic_registration`
- `com.apple.wifip2pd`

</details>

## Management profile keys

- `allowUniversalControl (com.apple.applicationaccess)`: False disables Universal Control. Available from macOS 13.0; default true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.ensemble` (agent): `/System/Library/LaunchAgents/com.apple.ensemble.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [universal-control-fix](https://github.com/MaoYo42/universal-control-fix) (GitHub): In Chinese. README of a repair tool that checks Wi-Fi, Bluetooth, awdl0 and this process, and covers rapportd errors.
2. [Inside Universal Control](https://eclecticlight.co/2022/06/06/inside-universal-control/) (The Eclectic Light Company, 2022-06-06): Explains a connection's log entries and how to compare logs from both devices.
3. [Apple Support article on Universal Control](https://support.apple.com/en-us/102459) (Apple Support): Apple's full requirements, setup, disconnect shortcut and troubleshooting.
4. [uc-status](https://github.com/nvsd/uc-status) (GitHub): Staged repair steps, from restarting this process to resetting the wireless link. Tested only on macOS 27.
5. [2.8.1 Audit Universal Control Settings](https://www.tenable.com/audits/items/CIS_Apple_macOS_14.0_Sonoma_v3.1.0_L1.audit:48663a409e68fcd7fe554157050610cc) (Tenable): CIS benchmark view for admins, with a separate com.apple.universalcontrol payload.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about UniversalControl](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UniversalControl%3A%20&process=UniversalControl) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UniversalControl%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
