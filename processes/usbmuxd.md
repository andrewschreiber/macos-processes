---
name: "usbmuxd"
summary: "Connects your Mac to iPhones, iPads and other iOS devices over USB or Wi-Fi."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/Resources/usbmuxd"
kind: daemon
launchd_labels: ["com.apple.usbmuxd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# usbmuxd

Connects your Mac to iPhones, iPads and other iOS devices over USB or Wi-Fi.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_usbmuxd |
| Starts | Kept running by launchd |
| Connected with | iPhone and iPad connections in Finder, Syncing and backing up a device to the Mac, Finder option "Show this iPhone when on Wi-Fi", Xcode device connections, Third-party iPhone tools such as libimobiledevice |
| macOS versions | 13, 14, 15, 26, 27. In 13, 14, 15, 26 at `/Library/Apple/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/Resources/usbmuxd` |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about usbmuxd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbmuxd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbmuxd%3A%20&process=usbmuxd) |

## What it does

Its man page calls it the iOS communications daemon and says it starts at boot without user action. Published descriptions say it listens on a local socket, /var/run/usbmuxd, and relays requests from programs on the Mac to the attached device. Its entitlement refers to Lockdown storage, which probably relates to the records that let a Mac and a device trust each other. Since iOS 17, some device communication uses a newer system in which the iPhone also appears as a network device.

**History.** The pymobiledevice3 project says devices up to iOS 16 communicated over TCP, with usbmuxd handling USB, while iOS 17 introduced a RemoteXPC-based system in which a connected iPhone creates a network device.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.usbmuxd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileDevice.framework/Versions/A/Resources/usbmuxd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.2 to 2.3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- iOS device communication that relies on it, over USB or Wi-Fi, probably including syncing and backup in Finder. (inferred)
- Programs that reach an iPhone through /var/run/usbmuxd would probably lose that route. ([inferred](https://github.com/jiaxw32/iNote/wiki/Usbmux))

## Why it gets busy

- Probably large transfers to or from a connected device, such as a sync or backup. (inferred)
- One developer saw 99% CPU in 2015 on OS X 10.11.1 while Xcode did not recognize devices; no cause was established. ([reported](https://developer.apple.com/forums/thread/25957))

**Normal or not?** The man page says it starts at boot by itself, so seeing it with no iPhone attached is expected. The Apple copy on this system runs from /System/Library/PrivateFrameworks/MobileDevice.framework and is signed as com.apple.usbmuxd.

## What you can do

- To see which programs use a connected device, set DebugLevel to 7 in /Library/Preferences/com.apple.usbmuxd.plist, then filter for usbmuxd in Console, according to a 2018 write-up. **Risk:** Adds log output until you remove the setting; may not work the same way on current macOS. ([reported](https://worthdoingbadly.com/usbmuxdebug/))
- If a device does not appear in Xcode, one developer in 2017 ended usbmuxd manually, with only occasional success. **Risk:** Probably interrupts any sync, backup or debugging in progress; finish those first. ([reported](https://developer.apple.com/forums/thread/83728))

## What it can reach

- **Entitlements:** 1, among them protected system storage (1). They show what it may do, not what it does.
- **Listening sockets:** `Listeners`.
- **Network:** Local network traffic is expected, as the man page says it finds iOS devices on Wi-Fi through Bonjour. Apple lists TCP port 62078 for device pairing, sync and backup, without naming usbmuxd.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Lockdown`

</details>

## Files

- `/var/run/usbmuxd`: Local socket that Mac programs open to reach a connected device. ([source](https://github.com/jiaxw32/iNote/wiki/Usbmux))
- `/var/db/lockdown`: Mac and iOS device pairing records, according to the open-source usbmuxd project. ([source](https://github.com/libimobiledevice/usbmuxd))
- `/Library/Preferences/com.apple.usbmuxd.plist`: Optional file you create to set the debug level, according to a 2018 write-up. ([source](https://worthdoingbadly.com/usbmuxdebug/))

## launchd jobs

- `com.apple.usbmuxd` (daemon): `/Library/Apple/System/Library/LaunchDaemons/com.apple.usbmuxd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Learn how iOS devices sync over USB by enabling usbmuxd's debug logs](https://worthdoingbadly.com/usbmuxdebug/) (worthdoingbadly.com, 2018-11-25): Shows how to log which Mac programs access a connected device.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss usbmuxd

Seen it use too much CPU, or know what is missing here? [Open an issue about usbmuxd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=usbmuxd%3A%20&process=usbmuxd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22usbmuxd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/usbmuxd.md)
