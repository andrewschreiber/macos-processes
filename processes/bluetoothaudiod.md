---
name: "bluetoothaudiod"
summary: "Probably helps Bluetooth headsets and speakers work with calls, Siri and media playback. Apple publishes no description of it."
summary_basis: inferred
path: "/usr/sbin/bluetoothaudiod"
kind: agent
launchd_labels: ["com.apple.bluetoothaudiod"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bluetoothaudiod

Probably helps Bluetooth headsets and speakers work with calls, Siri and media playback. Apple publishes no description of it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Bluetooth headphones, headsets and speakers, Phone and FaceTime calls, Siri, Now Playing |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about bluetoothaudiod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothaudiod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothaudiod%3A%20&process=bluetoothaudiod) |

## What it does

This launchd agent runs as the logged-in user, with entitlements for the Bluetooth system, phone call services, Siri activation, Do Not Disturb state and Now Playing information. On macOS Sonoma, users find the audio codec log lines under bluetoothd, so how the two processes share the work today is not clear.

**History.** Users discussed its codec settings by December 2017, on macOS 10.13. An online man page copy dated June 2, 2019 is mostly template text. In 2024, macOS Sonoma users reported that the old aptX setting had no effect.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.bluetoothaudiod"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/bluetoothaudiod`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Bluetooth audio disconnected when the system killed it, according to macOS Catalina users. ([reported](https://web.archive.org/web/20261116112551/https://discussions.apple.com/thread/251061620), not rechecked)
- Headset call, Siri and media functions may be affected, judging by its entitlements. (inferred)

## Why it gets busy

- One user's 2020 MacBook Air with macOS Catalina showed it at 100% CPU until force quit; no cause was confirmed. ([reported](https://web.archive.org/web/20261118074236/https://discussions.apple.com/thread/251566996), not rechecked)

## What you can do

- If CPU stays high, disconnect all Bluetooth audio devices in Bluetooth settings, then reconnect them one at a time to find the trigger. **Risk:** No sound or microphone input from disconnected devices. ([reported](https://web.archive.org/web/20261118074236/https://discussions.apple.com/thread/251566996), not rechecked)
- Force quit it in Activity Monitor, which one Catalina user reported ended the high CPU load. **Risk:** Bluetooth audio can cut out, the headset may not reconnect by itself, and the high load can return. ([reported](https://web.archive.org/web/20261118074236/https://discussions.apple.com/thread/251566996), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, `kTCCServiceBluetoothPeripheral`.
- **Entitlements:** 20, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.bluetoothaudiod`, `com.apple.bluetoothaudiod.cb`, `com.apple.bluetoothaudiodtest`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `application-identifier`, `com.apple.BTServer.allowRestrictedServices`, `com.apple.BTServer.le.att`, `com.apple.accessories.transport.allowauth`, `com.apple.application-identifier`, `com.apple.bluetooth.custom.properties.writable`, `com.apple.bluetooth.pairedInfoSecurity`, `com.apple.bluetooth.system`, `com.apple.bluetoothaudiod.cb`, `com.apple.donotdisturb.service`, `com.apple.mediaremote.full-now-playing-read-access`, `com.apple.private.donotdisturb.state.request.client-identifiers`, `com.apple.private.siri.activation`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.siri.activation`, `com.apple.siri.external_request`, `com.apple.symptom_diagnostics.report`, `com.apple.telephonyutilities.callservicesd`

</details>

## Files

- `/var/root/Library/Preferences/bluetoothaudiod.plist`: Reported on macOS 10.13.2; holds codec settings and exists only after a user writes one with sudo defaults. ([source](https://areilly.com/2017/07/29/enabling-aac-and-aptx-over-bluetooth-on-macos/))

## launchd jobs

- `com.apple.bluetoothaudiod` (agent): `/System/Library/LaunchAgents/com.apple.bluetoothaudiod.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [bluetoothaudiod spikes to 100% CPU load, MacBook Air gets hot, fan gets super loud](https://web.archive.org/web/20261118074236/https://discussions.apple.com/thread/251566996) (Apple Community, archived copy): Reports high CPU on a 2020 MacBook Air and a way to look for the triggering device.
2. [Enabling AAC and AptX over Bluetooth on MacOS](https://areilly.com/2017/07/29/enabling-aac-and-aptx-over-bluetooth-on-macos/) (areilly.com, 2017-07-29): Explains the old codec settings, their location, and why the read command can fail.
3. [bluetoothaudiod crashes after Macbook updated to Catalina (still crashing on 10.15.3)](https://web.archive.org/web/20261116112233/https://discussions.apple.com/thread/251167121) (Apple Community, archived copy): Users discuss the kernel killing the process as idle, with no confirmed fix.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss bluetoothaudiod

Seen it use too much CPU, or know what is missing here? [Open an issue about bluetoothaudiod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bluetoothaudiod%3A%20&process=bluetoothaudiod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bluetoothaudiod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/bluetoothaudiod.md)
