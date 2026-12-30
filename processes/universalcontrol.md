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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Universal Control, System Settings \> Displays, Link Keyboard and Mouse in Control Center, Handoff |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about UniversalControl](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UniversalControl%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UniversalControl%3A%20&process=UniversalControl) |

## What it does

A per-user agent, started by the launchd job com.apple.ensemble. Apple's man page says it has no configuration options and that users should not run it manually.

**History.** First appeared as a beta in macOS 12.3, with the full release in macOS 12.4 and iPadOS 15.4.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.universalcontrol"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/UniversalControl.app/Contents/MacOS/UniversalControl`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac's keyboard, mouse or trackpad can no longer be shared with nearby Macs and iPads. (inferred)
- Dragging items between linked devices stops working. (inferred)

**Supported way to turn it off.** System Settings \> Displays \> Advanced: turn off "Allow your pointer and keyboard to move between any nearby Mac or iPad."

## Why it gets busy

- Another Mac or iPad is linked. The process then exchanges input, sync, drag and clipboard events with it. ([reported](https://eclecticlight.co/2022/06/06/inside-universal-control/))

## What you can do

- Check every device: same Apple Account with two-factor authentication, Bluetooth, Wi-Fi and Handoff on, within 10 meters, and no cellular or internet connection sharing. **Risk:** Cuts off devices that use connection sharing. ([documented](https://support.apple.com/en-us/102459))
- Check whether a VPN, other security software, or a firewall blocking all incoming connections is interfering. **Risk:** Pausing a VPN or changing the firewall lowers protection; restore it afterward. Ask IT first on a managed Mac. ([documented](https://support.apple.com/en-us/102459))
- Turn Universal Control off in System Settings \> Displays \> Advanced, restart each device, then turn it back on. **Risk:** Linked devices disconnect; unsaved work can be lost. ([documented](https://support.apple.com/en-us/102459))
- If the link is stuck, quit UniversalControl; a repair tool's developer says macOS starts it again. **Risk:** Drops the link and may break a drag between devices. Not an Apple procedure. ([reported](https://github.com/nvsd/uc-status))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 18, among them private user data (1), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.ensemble`, `com.apple.ensemble.dragserver`.
- **Network:** Connects to nearby Macs and iPads on the same Apple Account, with Bluetooth and Wi-Fi required. Logs published by The Eclectic Light Company show input events traveling over AWDL, Apple's direct Wi-Fi link. An iPad can also connect by USB.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-dispatch`

**Other:** `com.apple.CompanionLink`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.nearbyinteraction.background`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.writer`, `com.apple.private.nearbyinteraction.device-presence`, `com.apple.private.nearbyinteraction.privileged`, `com.apple.private.skylight.universal-control`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.wifi.join_history`, `com.apple.wifi.peer_traffic_registration`, `com.apple.wifip2pd`

</details>

## Management profile keys

- `allowUniversalControl (com.apple.applicationaccess)`: False disables Universal Control. Available from macOS 13.0; default true. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.ensemble` (agent): `/System/Library/LaunchAgents/com.apple.ensemble.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [universal-control-fix](https://github.com/MaoYo42/universal-control-fix) (GitHub): In Chinese. README of a repair tool that checks Wi-Fi, Bluetooth, awdl0 and this process, and covers rapportd errors.
2. [Inside Universal Control](https://eclecticlight.co/2022/06/06/inside-universal-control/) (The Eclectic Light Company, 2022-06-06): Explains a connection's log entries and how to compare logs from both devices.
3. [Apple Support article on Universal Control](https://support.apple.com/en-us/102459) (Apple Support): Apple's full requirements, setup, disconnect shortcut and troubleshooting.
4. [uc-status](https://github.com/nvsd/uc-status) (GitHub): Staged repair steps, from restarting this process to resetting the wireless link. Tested only on macOS 27.
5. [2.8.1 Audit Universal Control Settings](https://www.tenable.com/audits/items/CIS_Apple_macOS_14.0_Sonoma_v3.1.0_L1.audit:48663a409e68fcd7fe554157050610cc) (Tenable): CIS benchmark view for admins, with a separate com.apple.universalcontrol payload.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- Its files on disk

## Discuss UniversalControl

Seen it use too much CPU, or know what is missing here? [Open an issue about UniversalControl](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UniversalControl%3A%20&process=UniversalControl) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UniversalControl%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/universalcontrol.md)
