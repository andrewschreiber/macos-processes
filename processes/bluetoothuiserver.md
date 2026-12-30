---
name: "BluetoothUIServer"
summary: "Shows Bluetooth dialogs, such as the \"Connection Request\" window that asks you to accept or reject a device."
summary_basis: reported
path: "/System/Library/CoreServices/BluetoothUIServer.app/Contents/MacOS/BluetoothUIServer"
kind: agent
launchd_labels: ["com.apple.bluetoothUIServer"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# BluetoothUIServer

Shows Bluetooth dialogs, such as the "Connection Request" window that asks you to accept or reject a device.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Bluetooth settings, Bluetooth pairing and connection requests, Bluetooth mice, keyboards and other accessories |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about BluetoothUIServer](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothUIServer%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothUIServer%3A%20&process=BluetoothUIServer) |

## What it does

launchd runs it as an agent for the logged-in user, under the job com.apple.bluetoothUIServer, separate from the Bluetooth daemon, bluetoothd. In one logged case on macOS 27.0.1, it received a pairing message over XPC and then brought a new panel to the front; it also has an entitlement for system notifications, but no source found says which it posts.

**History.** A July 2010 blog post already names it in connection with Bluetooth pairing dialogs on a Mac mini.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.BluetoothUIServer"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/BluetoothUIServer.app/Contents/MacOS/BluetoothUIServer`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably the Bluetooth connection and pairing dialogs would not appear, so you could not accept a new device that needs approval. (inferred)

**Supported way to turn it off.** System Settings \> Bluetooth turns Bluetooth off entirely, except on a desktop Mac whose only input devices use Bluetooth. No separate switch for these dialogs was found.

## Why it gets busy

- Repeated pairing requests from a nearby device. In 2010 a user saw hundreds of these processes build up in about 12 hours, until the Mac locked up; no recent report was found. ([reported](https://ruk.ca/content/bluetooth-discovery-update))

**Normal or not?** A Connection Request window can appear during pairing. It does not prove that pairing failed: in one report on macOS 27.0.1, it appeared although the Magic Mouse already worked.

## What you can do

- If a Connection Request names a device you do not know, click Cancel to reject it. The window also has an "Ignore this device" button. **Risk:** Cancel also rejects your own device; click Connect for that. ([reported](https://github.com/squizzeak/magic-switch/issues/2))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, `kTCCServiceBluetoothAlways`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.bluetoothUIServer`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.bluetooth.nsxpc`, `com.apple.bluetooth.system`, `com.apple.private.bmk.allow`, `com.apple.private.notificationcenter-system`

</details>

## Management profile keys

- `allowBluetoothModification`: Allow Bluetooth modification: prevents the user from modifying Bluetooth settings on macOS 14 or later, with no supervision needed. Apple does not say that it stops this process or its dialogs. ([source](https://support.apple.com/guide/deployment/restrictions-for-mac-depba790e53/web))

## launchd jobs

- `com.apple.bluetoothUIServer` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.bluetoothUIServer.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Magic Mouse handoff leaves a redundant macOS connection-request dialog even though the mouse works](https://github.com/squizzeak/magic-switch/issues/2) (GitHub, 2026-10-16): Timestamped logs from two reproductions show the pairing message arriving and the panel opening. The cause is not proven.
2. [pair-assist --auto: first BLE pairing on macOS with no clicks](https://github.com/LeeNX/ESP32-BLE-Gamepad-HIL/pull/128) (GitHub, 2026-12-15): Shows that a connection from a developer's own Bluetooth LE script also triggers the dialog on macOS 27.
3. [Bluetooth Discovery Update](https://ruk.ca/content/bluetooth-discovery-update) (ruk.ca, 2010-07-14): An old account of a card terminal that kept sending pairing requests, and how the author closed the dialogs.

## Not known yet

- Result of removing it
- What it connects to
- Its files on disk

## Discuss BluetoothUIServer

Seen it use too much CPU, or know what is missing here? [Open an issue about BluetoothUIServer](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=BluetoothUIServer%3A%20&process=BluetoothUIServer) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22BluetoothUIServer%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetoothuiserver.md)
