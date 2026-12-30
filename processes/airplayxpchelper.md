---
name: "AirPlayXPCHelper"
summary: "Finds AirPlay devices and runs the Mac's connections to them, such as screen mirroring or audio to an Apple TV or speaker."
summary_basis: reported
path: "/usr/libexec/AirPlayXPCHelper"
kind: daemon
launchd_labels: ["com.apple.AirPlayXPCHelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AirPlayXPCHelper

Finds AirPlay devices and runs the Mac's connections to them, such as screen mirroring or audio to an Apple TV or speaker.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | AirPlay, Screen mirroring to an Apple TV or other receiver, AirPlay audio to speakers |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about AirPlayXPCHelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayXPCHelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayXPCHelper%3A%20&process=AirPlayXPCHelper) |

## What it does

This launchd daemon runs as root and offers other processes Core Media services for endpoints, route discovery and routing. In macOS 26 logs, it finds receivers over Bluetooth LE and activates or deactivates the AirPlay endpoint, while audiomxd tracks the route and ends sessions that do not finish activating.

**History.** User reports name it as early as 2015, on OS X El Capitan; no source found says when it first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AirPlayXPCHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AirPlayXPCHelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.AirPlayXPCHelper`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably AirPlay device discovery, screen mirroring and audio to AirPlay speakers. (inferred)

## Why it gets busy

- An active AirPlay session. In 2015, one user reported very high CPU use, cause not given, while streaming to an Apple TV after upgrading to OS X El Capitan. ([reported](https://web.archive.org/web/20261120135044/https://discussions.apple.com/thread/7258110), not rechecked)
- Nearby AirPlay devices: it contacts receivers it discovers, so network activity can appear when you are not using AirPlay. ([reported](https://qastack.cn/apple/217253/little-snitch-reports-outgoing-connections-for-airplayxpchelper-for-wrong-subnets))

**Normal or not?** Short connections to port 7000 on a nearby AirPlay device fit normal discovery, even on another subnet: one user, not Apple, traced such attempts to neighbors' Apple TVs.

## What you can do

- If mirroring or audio fails between VLANs, check the firewall between them. One admin fixed it by letting the Apple TV connect back to the Mac's network on high ports. **Risk:** Opens a range of ports to the Mac's network. Limit the rule to the Apple TV's address. ([reported](https://fy.blackhats.net.au/blog/2020-05-03-resolving-airplayxpchelper-perr-null-kcancelederr-with-apple-tv-and-macos/))
- If Apple Music shows an error instead of playing to an AirPlay speaker, one article suggests quitting AirPlayXPCHelper in Activity Monitor; it restarts by itself. **Risk:** May need an administrator password. Will probably drop any AirPlay session. The author says the fault comes back, cause unknown. ([reported](https://lewnnaz.pages.dev/posts/how-i-fixed-my-airplay-speaker-not-playing-apple-music-from-a-mac))
- If mirroring to a third-party receiver stops after about a minute, check that its AirPlay audio support is on. Without it, macOS 26 timed out the session in one logged case. **Risk:** The receiver may play the Mac's sound. ([reported](https://github.com/jqssun/android-airplay-server/issues/54))

## What it can reach

- **Privacy:** Apple lets it use without asking you: screen recording.
- **Entitlements:** 43, among them private user data (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 14, for example `com.apple.AirPlayXPCHelper`, `com.apple.coremedia.bufferedairplayglobalroutingregistry.xpc`, `com.apple.coremedia.endpoint.xpc`.
- **Network:** Connects to AirPlay receivers, usually on TCP port 7000, to query them and control sessions; users also saw attempts on port 5000. An Apple TV may need to connect back on high ports to synchronize clocks.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`

**Network and iCloud:** `com.apple.developer.networking.route_nc_read`, `com.apple.private.network.reserved-port`

**Other:** `com.apple.AirPlayAgent.xpc`, `com.apple.CompanionLink`, `com.apple.MFAAuthentication`, `com.apple.PairingManager.HomeKit`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.TapToRadarKit.service-access`, `com.apple.airplay.agent.services.allow`, `com.apple.bluetooth.system`, `com.apple.coremedia.virtualdisplaycg.allow`, `com.apple.mediaremote.device-info`, `com.apple.nearbyinteraction.background`, `com.apple.private.airplay.mangrove.client`, `com.apple.private.appfirewallclient`, `com.apple.private.audio.driver.extrinsic.registration`, `com.apple.private.corewifi`, `com.apple.private.darwin-notification.restrict-post.AirPlay.DACP.mutetoggle`, `com.apple.private.darwin-notification.restrict-post.AirPlay.DACP.volumedown`, `com.apple.private.darwin-notification.restrict-post.AirPlay.DACP.volumeup`, `com.apple.private.nearbyinteraction.device-presence`, `com.apple.private.nearbyinteraction.privileged`, `com.apple.private.rtcreportingd`, `com.apple.private.videoprocessing.remote`, `com.apple.rapport.Client`, `com.apple.runningboard.process-state`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.ts.tmpdir`, `com.apple.sharing.Client`, `com.apple.sharing.DeviceDiscovery`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.manager-access`, `com.apple.wifi.peer_traffic_registration`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## Management profile keys

- `com.apple.airplay: Whitelist`: Limits AirPlay to the listed devices; an empty list allows any device. ([source](https://support.apple.com/guide/deployment/dep5e646123a/web))
- `com.apple.airplay: Passwords`: Supplies passwords for protected AirPlay destinations, so fewer people need to know them. ([source](https://support.apple.com/guide/deployment/dep5e646123a/web))

## launchd jobs

- `com.apple.AirPlayXPCHelper` (daemon): `/System/Library/LaunchDaemons/com.apple.AirPlayXPCHelper.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Mac screen mirroring drops: 64 s timeout with audio advertising off, and "Allow new connections" drops the session on Bluetooth LE discovery probes](https://github.com/jqssun/android-airplay-server/issues/54) (GitHub, 2026-10-05): Timestamped macOS 26 logs of this process and audiomxd sharing a mirroring session, with a reusable log command.
2. [AirPlay screen mirroring: about 6 new frames per second, the XeGfx encoder is not registered in VTEncoderXPCService](https://github.com/rodgod-rr/XeGfx-intel-drivers/issues/35) (GitHub, 2026-12-27): Uses this process's logs to study slow mirroring with third-party Intel graphics drivers, not Apple hardware.
3. [Resolving AirPlayXPCHelper Perr NULL kCanceledErr with Apple TV and MacOS](https://fy.blackhats.net.au/blog/2020-05-03-resolving-airplayxpchelper-perr-null-kcancelederr-with-apple-tv-and-macos/) (fy.blackhats.net.au, 2020-05-03): Traces a logged error to a firewall between VLANs, using Mac and Apple TV logs.
4. [AirPlay 2 Is Not Always AWDL](https://charlesgillham.me.uk/blog/airplay-2-is-not-always-awdl/) (charlesgillham.me.uk, 2026-04-30): Packet capture of AirPlay audio sent to a Mac, with ports used and this process's log output.

## Not known yet

- A supported way to turn it off
- Its files on disk

## Discuss AirPlayXPCHelper

Seen it use too much CPU, or know what is missing here? [Open an issue about AirPlayXPCHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AirPlayXPCHelper%3A%20&process=AirPlayXPCHelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AirPlayXPCHelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airplayxpchelper.md)
