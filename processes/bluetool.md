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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Bluetooth, System Settings \> Bluetooth |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about BlueTool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BlueTool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BlueTool%3A%20&process=BlueTool) |

## What it does

Apple has no man page for it, so this description comes from outside developers and researchers. Its entitlements on macOS 27.3 fit the role: they include Bluetooth control and access to Apple's Bluetooth module driver.

**History.** A researcher described BlueTool on iOS 8.4 in December 2015. By June 2021, developers working on macOS Monterey reported that bluetoothd called it to run a boot script and check firmware.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BlueTool"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/BlueTool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Bluetooth can stay off with no address, as reported on a non-Apple PC running macOS 27.3, where the stock BlueTool exited with an error. ([reported](https://github.com/sqlsec/Snapdragon-Hackintosh/pull/35))
- bluetoothd can quit and restart repeatedly when the boot script fails, as reported in 2021 on unsupported Bluetooth chips. ([reported](https://github.com/acidanthera/BrcmPatchRAM/pull/12))

## Why it gets busy

- bluetoothd asks it to run its built-in boot script, which includes a firmware check. ([reported](https://github.com/acidanthera/BrcmPatchRAM/pull/12))
- With a non-Apple Bluetooth chip, the script fails, bluetoothd quits, launchd restarts it, and the cycle repeats. Reported in 2021. ([reported](https://github.com/acidanthera/BrcmPatchRAM/pull/12))

## What it can reach

- **Entitlements:** 8, among them credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.BlueTool`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.developer.driverkit.userclient-access`, `com.apple.security.exception.iokit-user-client-class`

**Other:** `com.apple.bluetooth.control`, `com.apple.driver.AppleBluetoothModule.user-access`, `com.apple.driver.AppleConvergedIPC.user-access`, `com.apple.private.ZhuGeSupport.CopyValue`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.BlueTool` (daemon): `/System/Library/LaunchDaemons/com.apple.BlueTool.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Add BlueToolFixup by dhinakg, Pull Request \#12, acidanthera/BrcmPatchRAM](https://github.com/acidanthera/BrcmPatchRAM/pull/12) (GitHub, 2021-06-12): Logs of how bluetoothd and BlueTool interact in Monterey, and why unsupported chips fail.
2. [fix(tools,docs): support macOS builds for bluetool/absentd and document post-install setup](https://github.com/sqlsec/Snapdragon-Hackintosh/pull/35) (GitHub, 2026-12-20): The stock daemon failing on a non-Apple PC with macOS 27.3. In Chinese.
3. [starlte Bluetooth in iOS: BlueTool and bluetoothd on the kernel's com.apple.uart.bluetooth](https://github.com/Scion-Project/hakios-starlte/pull/44) (GitHub, 2026-11-03): How the iOS 16.5 version selects its scripts and reaches the chip.
4. [Analysis of the iOS Bluetooth Stack: BlueTool](https://www.lightbulbone.com/posts/2015/12/bluetool/) (lightbulbone.com, 2015-12-27): Study of the iOS 8.4 version's commands, service messages and hardware access.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss BlueTool

Seen it use too much CPU, or know what is missing here? [Open an issue about BlueTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BlueTool%3A%20&process=BlueTool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BlueTool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetool.md)
