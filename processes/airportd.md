---
name: "airportd"
summary: "Manages the Mac's Wi-Fi interfaces, runs network scans and answers Wi-Fi requests from apps and macOS."
summary_basis: documented
path: "/usr/libexec/airportd"
kind: daemon
launchd_labels: ["com.apple.airportd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# airportd

Manages the Mac's Wi-Fi interfaces, runs network scans and answers Wi-Fi requests from apps and macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Wi-Fi, Wi-Fi settings in System Settings, Wi-Fi status menu in the menu bar, Apps that show Wi-Fi name, signal or speed |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about airportd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22airportd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=airportd%3A%20&process=airportd) |

## What it does

Apple's manual page says not to run it directly; launchd keeps it running as root and registers its CoreWLAN and CoreWiFi services. Published logs show it receiving scan and transmit rate requests and recording which process sent each one.

**History.** The manual page in macOS 27.3 is still dated July 5, 2006.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.airport.airportd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/airportd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.1 MB |
| CPU time, idle desktop | 1.78 s in 30 minutes, 4.02 s in the first hour after startup |
| Wakeups, idle desktop | 3803 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 3.9 to 4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Probably Wi-Fi scanning, joining and network changes. (inferred)
- Probably Wi-Fi details in apps that use CoreWLAN. (inferred)

**Supported way to turn it off.** System Settings \> Wi-Fi, then turn Wi-Fi off. This turns off Wi-Fi itself. launchd is set to keep airportd running.

## Why it gets busy

- The Stats menu bar app on macOS 27. Users logged about 13,700 to 17,000 rejected connections per second, with reports continuing in December 2026 on Stats 3.1.5. ([reported](https://github.com/exelban/stats/issues/3629))
- OrbStack with network\_bridge on. One user on macOS 26.4.1 saw about 100% CPU while airportd kept listing bridge interfaces. ([reported](https://github.com/orbstack/orbstack/issues/2461))
- A live scan started by system\_profiler SPAirPortDataType. One user measured about 7.6 seconds over 97 channels, with packet loss during calls. ([reported](https://github.com/pokowaka/stats/issues/1))
- Repeated network configuration changes. One user on macOS 15.7.7 traced CPU spikes to a DNS option in wg-quick, a WireGuard tool. ([reported](https://github.com/exelban/stats/issues/3536))

## What you can do

- If Stats is running on macOS 27, quit it and see whether airportd calms down. Users report that reopening it ends the loop. **Risk:** No Stats readings while it is closed. The loop can return after reopening. ([reported](https://github.com/exelban/stats/issues/3629))
- If OrbStack is installed, run: orb config set network\_bridge false. Then run orb stop and orb start. **Risk:** Stops running containers and breaks direct access to container IP addresses and container domains that need it. Localhost port forwarding still works. ([reported](https://github.com/orbstack/orbstack/issues/2461))
- Search the system log for airportd lines with "SCAN request received from pid", which name the process that asked for the scan. **Risk:** Changes nothing. The log can contain private details, so check it before sharing. ([reported](https://github.com/pokowaka/stats/issues/1))

## What it can reach

- **Entitlements:** 53, among them protected system storage (4), credentials and keys (5), kernel and hardware (5), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** 10, for example `com.apple.airportd`, `com.apple.corewlan-xpc`, `com.apple.private.corewifi-xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.airportd`, `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.wifi`, `com.apple.rootless.volume.iSCPreboot`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.fdr-access`, `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.security.nvram.wifi-psks`, `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.networkd.modify_settings`, `com.apple.networkd_privileged`, `com.apple.private.dark-wake-network-reachability`, `com.apple.private.wifid.host.network`, `com.apple.security.network.server`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.CompanionLink`, `com.apple.IPConfiguration.get-information`, `com.apple.centaurid.xpc`, `com.apple.countryd.access`, `com.apple.countryd.contribute`, `com.apple.developer.hardened-process`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.spectator`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.SkyLight.event.monitor`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.corewifi.bssid`, `com.apple.private.corewifi.countrycode`, `com.apple.private.corewifi.internal`, `com.apple.private.corewifi.mac-addr`, `com.apple.private.corewifi.user-agent`, `com.apple.private.lockdownmoded.read`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.wifianalytics`, `com.apple.private.wifid.interface.management`, `com.apple.private.wifivelocity`, `com.apple.runningboard.process-state`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.symptom_diagnostics.report`, `com.apple.wifi.bypass-location-services`, `com.apple.wifi.cloudasset-access`, `com.apple.wifip2pd`, `com.apple.wlan.authentication`

</details>

## Files

- `/Library/Preferences/com.apple.wifi.known-networks.plist`: Known Wi-Fi networks on macOS 11 and later, with security type, timestamps and auto-join state. The source does not say which process writes it. ([source](https://docs-macfor-io.pages.dev/plugins/network-wifi/))
- `/Library/Preferences/SystemConfiguration/com.apple.airport.preferences.plist`: Remembered networks, last connection and security type. The source does not say which process writes it. ([source](https://docs-macfor-io.pages.dev/plugins/network-wifi/))

## Management profile keys

- `RequireAdminForAirPortNetworkChange (com.apple.MCX)`: By its name, requires an administrator to switch Wi-Fi networks. Apple's page only lists the key in an example. ([source](https://developer.apple.com/documentation/devicemanagement/wifimanagedsettings.md))
- `RequireAdminToTurnAirPortOnOff (com.apple.MCX)`: By its name, requires an administrator to turn Wi-Fi on or off. Apple's page only lists the key in an example. ([source](https://developer.apple.com/documentation/devicemanagement/wifimanagedsettings.md))

## launchd jobs

- `com.apple.airportd` (daemon): `/System/Library/LaunchDaemons/com.apple.airportd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Network\] Stats drives airportd into a ~13,700/s XPC rejection loop on macOS 27 (Network module disabled)](https://github.com/exelban/stats/issues/3629) (GitHub, 2026-09-20): Log lines, affected macOS and Stats versions, and several users testing the cause.
2. [\`network\_bridge=true\` creates macOS bridge interfaces that trigger sustained \`airportd\` high CPU via Apple SystemConfiguration/IOKit](https://github.com/orbstack/orbstack/issues/2461) (GitHub, 2026-05-12): Process samples showing where airportd spends its time, plus a workaround and its cost.
3. [\[Bug\] system\_profiler SPAirPortDataType fallback triggers 7.6s 97-channel active Wi-Fi scans (causing WebRTC packet loss & 5s timeouts) and always returns \<redacted\>](https://github.com/pokowaka/stats/issues/1) (GitHub, 2026-09-29): How one command triggers a full live scan, with timings per band.
4. [\[Network\] Stats polls airportd 3x per sec for GET TX RATE in background](https://github.com/exelban/stats/issues/3536) (GitHub, 2026-08-14): The reporter first blamed Stats, then a wg-quick DNS option.

## Not known yet

- How to tell normal work from a problem
- What it connects to

## Discuss airportd

Seen it use too much CPU, or know what is missing here? [Open an issue about airportd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=airportd%3A%20&process=airportd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22airportd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/airportd.md)
