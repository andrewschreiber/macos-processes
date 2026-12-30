---
name: "BluetoothSetupAssistant"
summary: "Shows the window that helps you pair Bluetooth accessories, such as a keyboard or mouse, with your Mac."
summary_basis: documented
path: "/System/Library/CoreServices/BluetoothSetupAssistant.app/Contents/MacOS/BluetoothSetupAssistant"
kind: agent
launchd_labels: ["com.apple.btsa"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BluetoothSetupAssistant

Shows the window that helps you pair Bluetooth accessories, such as a keyboard or mouse, with your Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Bluetooth accessory pairing, Bluetooth keyboards, mice and trackpads, macOS Recovery |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about BluetoothSetupAssistant](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothSetupAssistant%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothSetupAssistant%3A%20&process=BluetoothSetupAssistant) |

## What it does

Apple's macOS 27 guide names Bluetooth Setup Assistant as the tool for pairing Bluetooth accessories in macOS Recovery. Apple says it does not appear there if an input device is already connected. In the installed system, it is a sandboxed app in CoreServices with a launchd agent, com.apple.btsa, that runs as the logged-in user. Older reports describe it opening at startup when the Mac found no keyboard, mouse or trackpad.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BluetoothSetupAssistant"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/BluetoothSetupAssistant.app/Contents/MacOS/BluetoothSetupAssistant`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably no guided pairing window, so a Mac with no wired keyboard or mouse could be hard to control. (inferred)

## Why it gets busy

- The Mac starts with no keyboard, mouse or trackpad detected, such as a Mac mini used only over VNC, and the assistant searches for a Bluetooth keyboard. Reported in 2016. ([reported](https://www.donovanbrown.com/post/Stop-Bluetooth-Setup-Assistant-on-Mac-Mini-with-no-keyboard-or-mouse))

**Normal or not?** In macOS Recovery, Apple says it appears only when no input device is already connected.

## What you can do

- On older macOS with System Preferences, open Bluetooth, click Advanced, and uncheck both options that open Bluetooth Setup Assistant at startup when no keyboard, mouse or trackpad is detected. **Risk:** No pairing offer at startup. If your only keyboard or mouse loses its pairing, you may need a wired one or remote access. Not confirmed on current macOS. ([reported](https://www.donovanbrown.com/post/Stop-Bluetooth-Setup-Assistant-on-Mac-Mini-with-no-keyboard-or-mouse))
- For managed Macs, a 2015 admin configuration sets BluetoothAutoSeekKeyboard and BluetoothAutoSeekPointingDevice to 0 in /Library/Preferences/com.apple.Bluetooth to stop the pop-ups. **Risk:** We found no Apple documentation for these keys, and they may have no effect on current macOS. If they work, a Mac without a wired input device gets no pairing prompt. ([reported](https://gist.github.com/loyaltyarm/069c7fab1386c9d7f3fd))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothAlways`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.btsa`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.bluetooth.internal`, `com.apple.security.app-sandbox`, `com.apple.security.device.bluetooth`, `com.apple.security.files.user-selected.read-only`

</details>

## Files

- `/Library/Preferences/com.apple.Bluetooth.plist`: System Bluetooth preferences, where a 2015 admin configuration sets the automatic keyboard and mouse search keys. Not confirmed on current macOS. ([source](https://gist.github.com/loyaltyarm/069c7fab1386c9d7f3fd))

## launchd jobs

- `com.apple.btsa` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.btsa.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use macOS Recovery on a Mac with Apple silicon](https://support.apple.com/en-gb/guide/mac-help/mchl82829c17/mac) (support.apple.com): Apple's full steps for starting in Recovery and pairing Bluetooth input devices.
2. [Stop Bluetooth Setup Assistant on Mac Mini with no keyboard or mouse](https://www.donovanbrown.com/post/Stop-Bluetooth-Setup-Assistant-on-Mac-Mini-with-no-keyboard-or-mouse) (donovanbrown.com, 2016-06-07): Steps to stop the dialog on a Mac mini used over VNC, for older macOS.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss BluetoothSetupAssistant

Seen it use too much CPU, or know what is missing here? [Open an issue about BluetoothSetupAssistant](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothSetupAssistant%3A%20&process=BluetoothSetupAssistant) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothSetupAssistant%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetoothsetupassistant.md)
