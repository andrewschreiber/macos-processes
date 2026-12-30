---
name: "com.apple.DriverKit.AppleUserECM"
summary: "Apple's generic driver for USB Ethernet adapters and hubs, including Realtek models. It runs outside the kernel."
summary_basis: reported
path: "/System/Library/DriverExtensions/com.apple.DriverKit.AppleUserECM.dext/com.apple.DriverKit.AppleUserECM"
kind: driver
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.DriverKit.AppleUserECM

Apple's generic driver for USB Ethernet adapters and hubs, including Realtek models. It runs outside the kernel.

| | |
|---|---|
| Kind | driver |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | USB Ethernet adapters, USB-C hubs and docks with an Ethernet port, System Settings \> Network |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.DriverKit.AppleUserECM](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.DriverKit.AppleUserECM%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.DriverKit.AppleUserECM%3A%20&process=com.apple.DriverKit.AppleUserECM) |

## What it does

This DriverKit extension ships with macOS, and users report that macOS picks it for Realtek RTL8153 or RTL8156 chips. An Apple engineer said he knows of no boot argument or sysctl that raises its 1500-byte MTU limit.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DriverKit.AppleUserECM"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/DriverExtensions/com.apple.DriverKit.AppleUserECM.dext/com.apple.DriverKit.AppleUserECM`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- USB Ethernet adapters that rely on it would probably lose their network connection. (inferred)

## Why it gets busy

- Heavy USB Ethernet traffic; a commenter blames the cost of copying data between the kernel and user space. ([reported](https://gist.github.com/MadLittleMods/3005bb13f7e7178e1eaa9f054cc547b0))

**Normal or not?** One developer found a sign of a stuck driver after wake: ifconfig shows the plugged-in adapter as inactive while its netstat input counter keeps rising.

## What you can do

- If the link stays inactive after sleep, replug the USB adapter or hub; replugging only the network cable did not help in one developer's tests. **Risk:** Disconnects everything on the hub; eject external disks first. ([reported](https://github.com/krzysztof-grobelny/usb-ethernet-watchdog))
- Do not kill the driver process to restore the link: for one developer it returned at times, but kernel panics followed. **Risk:** Panics saying AppleUserECM crashed too many times. ([reported](https://github.com/krzysztof-grobelny/usb-ethernet-watchdog))
- If speed is low, try an adapter that macOS runs with its NCM driver; one user reports full gigabit speed that way on an M1 MacBook. **Risk:** Costs money; other users report trouble with some NCM adapters too. ([reported](https://gist.github.com/MadLittleMods/3005bb13f7e7178e1eaa9f054cc547b0))

## What it can reach

- **Entitlements:** 4, among them kernel and hardware (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.developer.driverkit`, `com.apple.developer.driverkit.family.networking`, `com.apple.developer.driverkit.transport.usb`, `com.apple.private.driverkit.use-system-thread-group`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [usb-ethernet-watchdog](https://github.com/krzysztof-grobelny/usb-ethernet-watchdog) (GitHub, 2026-12): Explains the inactive link after sleep, lists failed fixes, and offers a script that reconnects the adapter.
2. [rtl8153-macos-legacy-ecm-workaround](https://github.com/AmeerJ97/rtl8153-macos-legacy-ecm-workaround) (GitHub): Documents a driver start failure on macOS 26.5. Its workaround changes the Mac's boot security policy, so read the warnings.
3. [Regression / Feature Request: Jumbo Frame (MTU 9000) support missing in AppleUserECM for RTL8156 2.5G USB adapters](https://developer.apple.com/forums/thread/821356) (Apple Developer Forums, 2026-04): An Apple engineer discusses the MTU limit and entitlements for a custom driver.
4. [realtek-rtl-8153-driver-osx-info.md](https://gist.github.com/MadLittleMods/3005bb13f7e7178e1eaa9f054cc547b0) (GitHub Gist): Long comment thread comparing adapters and drivers, with conflicting speed reports for this one.
5. [SLOW Ethernet on Apple Silicon MacBooks (M1 and M2) - TBT3-UDZ](https://support.plugable.com/t/slow-ethernet-on-apple-silicon-macbooks-m1-and-m2/24501) (Plugable Support, 2024-06-06): A user measures 450 to 500 Mbps through a dock on three Macs. The dock maker replies.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss com.apple.DriverKit.AppleUserECM

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.DriverKit.AppleUserECM](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.DriverKit.AppleUserECM%3A%20&process=com.apple.DriverKit.AppleUserECM) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.DriverKit.AppleUserECM%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.driverkit.appleuserecm.md)
