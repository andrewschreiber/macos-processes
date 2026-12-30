---
name: "remotepairingd"
summary: "Pairs the Mac with physical Apple development devices, such as an iPhone or Apple Watch, and sets up Xcode's trusted tunnel."
summary_basis: reported
path: "/Library/Apple/System/Library/PrivateFrameworks/RemotePairing.framework/Versions/A/XPCServices/remotepairingd.xpc/Contents/MacOS/remotepairingd"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# remotepairingd

Pairs the Mac with physical Apple development devices, such as an iPhone or Apple Watch, and sets up Xcode's trusted tunnel.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Xcode, Device Hub in Xcode, devicectl, Running and debugging apps on a physical iPhone, iPad, Apple Watch, Apple TV or Vision Pro |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26, 27) |
| Discuss | [GitHub issues about remotepairingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remotepairingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remotepairingd%3A%20&process=remotepairingd) |

## What it does

It is an XPC service inside Apple's private RemotePairing framework, and its signing identifier places it in the CoreDevice family. The pymobiledevice3 project's research notes say it asks remoted for connected devices, pairs with them, and then requests a trusted tunnel. The tunnel appears on the Mac as a utun network interface. Developer services on the device, such as the debug proxy, are reached through it.

**History.** The pymobiledevice3 notes tie this system to iOS 17, when Apple reworked how iOS devices communicate with the Mac.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CoreDevice.remotepairingd"' PID && echo "signed by Apple"
```

Apple's file is at `/Library/Apple/System/Library/PrivateFrameworks/RemotePairing.framework/Versions/A/XPCServices/remotepairingd.xpc/Contents/MacOS/remotepairingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Pairing new development devices would probably fail. (inferred)
- Xcode and devicectl would probably lose the tunnel they need to run and debug apps on devices with iOS 17 or later. (inferred)

## Why it gets busy

- One user saw it stuck at 119% CPU, with the console full of "connection was closed" errors. They suspected a newly paired Apple Watch but were not sure. Nobody replied. ([reported](https://developer.apple.com/forums/thread/771148))
- Opening a tunnel to a paired device, which logs a "Tunnel established" line. ([reported](https://docs.hex-rays.com/core/debugger/tutorials/ios_debugging_coredevice.md))

**Normal or not?** A log line such as "Tunnel established - interface: utun5" is part of a working connection. A console flooded with "No more data can be received, connection was closed" was reported together with high CPU use.

## What you can do

- Close apps that can keep a device tunnel open, such as Xcode, Console and Safari, then reconnect to the device. **Risk:** Ends debug sessions and live device logs. ([reported](https://docs.hex-rays.com/core/debugger/tutorials/ios_debugging_coredevice.md))
- If the trouble began with one device, Control-click it in the Device Hub sidebar, choose Unpair, then pair it again. Apple documents the steps, but not as a fix for this process. **Risk:** Xcode cannot use the device until it is paired again. Wireless pairing of an iPhone or iPad needs iOS or iPadOS 27 or later. Otherwise use a cable. ([inferred](https://developer.apple.com/documentation/xcode/managing-your-simulated-and-physical-devices-in-device-hub.md))
- To force a new tunnel, the Hex-Rays debugging guide runs: sudo pkill -9 remotepairingd. Then reconnect to the device. **Risk:** Force-quits a system process and drops current tunnels, so debugging or an app install can fail. Not documented by Apple. ([reported](https://docs.hex-rays.com/core/debugger/tutorials/ios_debugging_coredevice.md))

## What it can reach

- **Entitlements:** 19, among them protected system storage (1), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Network:** Connects to paired Apple devices over USB or the local network, not to a known internet server. Paired devices with iOS 17 or later advertise \_remotepairing.\_tcp over Bonjour on Wi-Fi. One report shows a connection to device port 49152. The tunnel uses a utun interface with IPv6 addresses.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Lockdown`

**Kernel and hardware:** `com.apple.private.skywalk.register-kernel-pipe`

**Network and iCloud:** `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.bluetooth.system`, `com.apple.dt.coredevice.tunnelservice.client`, `com.apple.private.RemoteServiceDiscovery.allow-sandbox`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.necp.match`, `com.apple.private.nehelper.privileged`, `com.apple.private.remoted.coredevice`, `com.apple.private.skywalk.register-user-pipe`, `com.apple.security.app-sandbox`, `com.apple.security.device.bluetooth`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fix(scripts): warm wireless RemotePairing tunnel before xctrace record](https://github.com/adityuhkapoor/t3-phone-bridge/pull/21) (GitHub, 2026-12-29): Shows why an idle wireless tunnel closes after about 10 seconds, and one xctrace workaround.
2. [iOS debugging with CoreDevice](https://docs.hex-rays.com/core/debugger/tutorials/ios_debugging_coredevice.md) (Hex-Rays Docs): Gives a log command for finding tunnel details, tested on macOS 15.0 with Xcode 16.0.
3. [Apple watch Xcode pairing & connection issues](https://developer.apple.com/forums/thread/813066?page=2) (Apple Developer Forums): Long thread on Watch pairing failures. One user's force-quit command worked after macOS and Xcode updates.
4. [RemoteXPC notes, pymobiledevice3](https://github.com/doronz88/pymobiledevice3/blob/master/misc/RemoteXPC.md) (GitHub): Explains the pairing and tunnel protocol step by step, with log samples and message contents.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss remotepairingd

Seen it use too much CPU, or know what is missing here? [Open an issue about remotepairingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=remotepairingd%3A%20&process=remotepairingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22remotepairingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/remotepairingd.md)
