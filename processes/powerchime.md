---
name: "PowerChime"
summary: "Plays the chime when you connect a power adapter to a Mac laptop."
summary_basis: reported
path: "/System/Library/CoreServices/PowerChime.app/Contents/MacOS/PowerChime"
kind: agent
launchd_labels: ["com.apple.powerchime"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PowerChime

Plays the chime when you connect a power adapter to a Mac laptop.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Charging sound on MacBook, Power adapter connection, Battery charging |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about PowerChime](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PowerChime%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PowerChime%3A%20&process=PowerChime) |

## What it does

launchd runs this CoreServices app, which has no man page, as an agent for the logged-in user. Its entitlements cover dark wake control, lid-closed power assertions and notification wake audio, which probably let it chime while the Mac sleeps or the lid is closed.

**History.** A 2015 OS X Daily article says the chime needs OS X Yosemite 10.10.3 or later and was on by default on the MacBook line, while MacBook Air and MacBook Pro needed a Terminal command.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.PowerChime"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/PowerChime.app/Contents/MacOS/PowerChime`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Mac probably makes no sound when you connect a charger. Charging itself should not depend on this process. (inferred)

## Why it gets busy

- On a MacBook Air with macOS 14.8, one user saw more than 100 open IPv6 TCP connections to a link-local address, growing until the process was killed. No cause was confirmed. ([reported](https://web.archive.org/web/20261114045322/https://discussions.apple.com/thread/256213471), not rechecked)
- On a 2010 MacBook Pro with High Sierra, launchd logged a respawn message every 10 seconds while the power cord was disconnected. ([reported](https://web.archive.org/web/20261118030910/https://discussions.apple.com/thread/250099511), not rechecked)

## What you can do

- To silence the chime, run in Terminal: defaults write com.apple.PowerChime ChimeOnNoHardware -bool true && killall PowerChime. To undo it, use false. **Risk:** No audible sign that power is connected. ([reported](https://www.karltarvas.com/macos-disable-charger-plug-in-sound/))
- Mute the system volume. One developer reports that the chime has followed it since macOS Big Sur and stays silent when the Mac is muted. **Risk:** Mutes all other sound too. ([reported](https://github.com/artginzburg/powerchime))
- If the chime repeats while plugged in, check for a loose or failing cable or charger, lint in the port, or a hub in the path. **Risk:** No risk to data. Charging stops while you swap cables. ([reported](https://lidshutter.com/blog/macbook-charging-sound))

## What it can reach

- **Entitlements:** 7, among them kernel and hardware (2). They show what it may do, not what it does.
- **Network:** No internet use is documented. The app links Apple's RemoteXPC and RemoteServiceDiscovery frameworks, so the reported link-local IPv6 traffic is possibly local device communication, but this is not confirmed.

<details><summary>All entitlements</summary>

**Kernel and hardware:** `com.apple.private.iokit.assertonlidclose`, `com.apple.private.iokit.darkwake-control`

**Other:** `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.applesmc.user-access`, `com.apple.private.audio.notification-wake-audio`, `com.apple.private.powerchime.remote`, `com.apple.private.skylight.privacy-indicator`

</details>

## Files

- `/System/Library/CoreServices/PowerChime.app/Contents/Resources/connect_power.aif`: The chime sound, as reported in 2015. ([source](https://osxdaily.com/2015/04/15/play-chime-sound-effect-when-macbook-power-connects))

## launchd jobs

- `com.apple.powerchime` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.powerchime.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [PowerChime.app Leaking 100+ ESTABLISHED IPv6 TCP Connections to Remote Link-Local Address](https://web.archive.org/web/20261114045322/https://discussions.apple.com/thread/256213471) (Apple Community, 2025, archived copy): Detailed report of unexpected connections on macOS 14.8. Useful if you saw this process in network telemetry.
2. [MacBook Keeps Making Charging Sound? Fix or Turn Off Chime](https://lidshutter.com/blog/macbook-charging-sound) (LidShutter, 2026-12-30): A Mac app vendor compares the two preference keys and lists causes of a repeating chime.
3. [How to Play a Power Charging Sound Effect in Mac OS X When a MacBook is Plugged in (Like iOS)](https://osxdaily.com/2015/04/15/play-chime-sound-effect-when-macbook-power-connects) (OS X Daily, 2015-04-15): Shows how to turn on and test the chime; comments cover repeated chimes and settings lost at reboot.
4. [com.apple.PowerChime error repeats every 10 seconds](https://web.archive.org/web/20261118030910/https://discussions.apple.com/thread/250099511) (Apple Community, archived copy): launchd log messages about the High Sierra respawning, tied to the disconnected power cord.
5. [powerchime: The missing macOS' PowerChime switcher](https://github.com/artginzburg/powerchime) (GitHub): Explains chime volume before and after Big Sur. Read the script before you run it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss PowerChime

Seen it use too much CPU, or know what is missing here? [Open an issue about PowerChime](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PowerChime%3A%20&process=PowerChime) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PowerChime%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/powerchime.md)
