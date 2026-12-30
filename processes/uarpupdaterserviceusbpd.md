---
name: "UARPUpdaterServiceUSBPD"
summary: "Probably handles firmware updates for accessories connected over USB Power Delivery, as a helper of Apple's accessory updater."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceUSBPD.xpc/Contents/MacOS/UARPUpdaterServiceUSBPD"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UARPUpdaterServiceUSBPD

Probably handles firmware updates for accessories connected over USB Power Delivery, as a helper of Apple's accessory updater.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | USB-C charging, Accessory firmware updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPUpdaterServiceUSBPD](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceUSBPD%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceUSBPD%3A%20&process=UARPUpdaterServiceUSBPD) |

## What it does

This XPC service in Apple's private MobileAccessoryUpdater framework has no known launchd job, links CoreUARP and holds USB-C and IOKit entitlements. An Apple patent describes UARP as the Universal Accessory Restore Protocol, which watches for and transfers new accessory firmware; no Apple page describing this process was found.

**History.** Users reported a memory leak on macOS 14.4.1 in April 2024; one reported it gone in macOS 14.5.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.UARPUpdaterServiceUSBPD"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceUSBPD.xpc/Contents/MacOS/UARPUpdaterServiceUSBPD`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5.3 to 5.4 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Accessory firmware updates over USB Power Delivery would probably not be installed. (inferred)

## Why it gets busy

- On macOS 14.4.1, users reported memory growth to several GB over hours or days. One user with a 2019 Intel MacBook Pro saw it only when charging through one particular USB-C port. ([reported](https://web.archive.org/web/20261119140843/https://discussions.apple.com/thread/255580206), not rechecked)
- Rapid, repeated power source notifications: one bug report shows about 4.8 percent CPU and 840 XPC log events in 10 seconds, on an unofficial macOS 27.3 port to a tablet. ([reported](https://github.com/yzddmr6/onepluspad-2pro-macos/issues/618))

**Normal or not?** One user reported about 4.3 MB after five hours on macOS 14.5. On 14.4.1, users described steady growth past 2 GB, treated as a memory leak.

## What you can do

- If its memory keeps growing on macOS 14.4.1, update to macOS 14.5 or later. One affected user reported that the growth stopped after 14.5. **Risk:** Rests on one user's report; no Apple statement about a fix was found. ([reported](https://web.archive.org/web/20261119140843/https://discussions.apple.com/thread/255580206), not rechecked)
- On a Mac with several USB-C ports, try charging from a different port and watch the process memory in Activity Monitor. **Risk:** Runs on battery while you move the cable; avoids the trigger one user found, not the cause. ([reported](https://web.archive.org/web/20261119140843/https://discussions.apple.com/thread/255580206), not rechecked)

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.iokit.IOPort.user-access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.USBCEntitlement`, `com.apple.accessoryupdater.uarp`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [ErhaiPower issue 618: power notification storm on a weak 5V or computer USB port](https://github.com/yzddmr6/onepluspad-2pro-macos/issues/618) (GitHub, 2026-12-25): Logs show how repeated power notifications wake this service on a tablet, not a Mac.
2. [UARPUpdaterServiceUSBPD process consuming huge amounts of memory](https://web.archive.org/web/20261119140843/https://discussions.apple.com/thread/255580206) (Apple Community, 2024, archived copy): Users compare memory growth, charger ports and results of updating to macOS 14.5.
3. [rdar://FB13736647: UARPUpdaterServiceUSBPD 2Gb+ memory leak](https://openradar.appspot.com/FB13736647) (Open Radar, 2024-04-22): Public copy of a bug report to Apple, with a citable feedback number.
4. [UARPUpdaterServiceUSBPD memory leak?](https://forum.3dconnexion.com/viewtopic.php?t=55637) (3Dconnexion Forum): Users of a third-party USB device maker's products ask about the memory growth.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss UARPUpdaterServiceUSBPD

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPUpdaterServiceUSBPD](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceUSBPD%3A%20&process=UARPUpdaterServiceUSBPD) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceUSBPD%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpupdaterserviceusbpd.md)
