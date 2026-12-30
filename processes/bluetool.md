---
name: "BlueTool"
summary: "Sets up the Mac's Bluetooth chip, running built-in setup scripts and handling chip firmware when bluetoothd asks."
summary_basis: reported
path: "/usr/sbin/BlueTool"
kind: daemon
launchd_labels: ["com.apple.BlueTool"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BlueTool

Sets up the Mac's Bluetooth chip, running built-in setup scripts and handling chip firmware when bluetoothd asks.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/bluetool)

## Why it gets busy

- bluetoothd asks it to run its built-in boot script, which includes a firmware check. ([github.com](https://github.com/acidanthera/BrcmPatchRAM/pull/12), reported)
- With a non-Apple Bluetooth chip, the script fails, bluetoothd quits, launchd restarts it, and the cycle repeats. Reported in 2021. ([github.com](https://github.com/acidanthera/BrcmPatchRAM/pull/12), reported)

## Is BlueTool a virus?

The genuine BlueTool is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.BlueTool"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/BlueTool`.

## Can I disable BlueTool?

- Bluetooth can stay off with no address, as reported on a non-Apple PC running macOS 27.3, where the stock BlueTool exited with an error. ([github.com](https://github.com/sqlsec/Snapdragon-Hackintosh/pull/35), reported)
- bluetoothd can quit and restart repeatedly when the boot script fails, as reported in 2021 on unsupported Bluetooth chips. ([github.com](https://github.com/acidanthera/BrcmPatchRAM/pull/12), reported)

## What does BlueTool do?

Apple has no man page for it, so this description comes from outside developers and researchers. Its entitlements on macOS 27.3 fit the role: they include Bluetooth control and access to Apple's Bluetooth module driver.

**Starts.** On demand.

**Connected with.** Bluetooth, System Settings \> Bluetooth.

**History.** A researcher described BlueTool on iOS 8.4 in December 2015. By June 2021, developers working on macOS Monterey reported that bluetoothd called it to run a boot script and check firmware.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 8, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.BlueTool`.

<details><summary>All 8 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.sik.access`

**Kernel and hardware**

- `com.apple.developer.driverkit.userclient-access`
- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `com.apple.bluetooth.control`
- `com.apple.driver.AppleBluetoothModule.user-access`
- `com.apple.driver.AppleConvergedIPC.user-access`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.BlueTool` (daemon): `/System/Library/LaunchDaemons/com.apple.BlueTool.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Add BlueToolFixup by dhinakg, Pull Request \#12, acidanthera/BrcmPatchRAM](https://github.com/acidanthera/BrcmPatchRAM/pull/12) (GitHub, 2021-06-12): Logs of how bluetoothd and BlueTool interact in Monterey, and why unsupported chips fail.
2. [fix(tools,docs): support macOS builds for bluetool/absentd and document post-install setup](https://github.com/sqlsec/Snapdragon-Hackintosh/pull/35) (GitHub, 2026-12-20): The stock daemon failing on a non-Apple PC with macOS 27.3. In Chinese.
3. [starlte Bluetooth in iOS: BlueTool and bluetoothd on the kernel's com.apple.uart.bluetooth](https://github.com/Scion-Project/hakios-starlte/pull/44) (GitHub, 2026-11-03): How the iOS 16.5 version selects its scripts and reaches the chip.
4. [Analysis of the iOS Bluetooth Stack: BlueTool](https://www.lightbulbone.com/posts/2015/12/bluetool/) (lightbulbone.com, 2015-12-27): Study of the iOS 8.4 version's commands, service messages and hardware access.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about BlueTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BlueTool%3A%20&process=BlueTool) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BlueTool%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
