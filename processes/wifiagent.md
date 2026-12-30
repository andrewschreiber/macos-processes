---
name: "WiFiAgent"
summary: "Performs Wi-Fi tasks in the user session for airportd, the system Wi-Fi daemon."
summary_basis: documented
path: "/System/Library/CoreServices/WiFiAgent.app/Contents/MacOS/WiFiAgent"
kind: agent
launchd_labels: ["com.apple.wifi.WiFiAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# WiFiAgent

Performs Wi-Fi tasks in the user session for airportd, the system Wi-Fi daemon.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Wi-Fi, Personal Hotspot, Ask to join networks, Ask to join hotspots |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about WiFiAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WiFiAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WiFiAgent%3A%20&process=WiFiAgent) |

## What it does

Apple's man page says it must not be invoked directly. Its job registers notification services named join, recommend, autohotspot and diagnostics, so it probably handles those Wi-Fi notifications, and its entitlements also cover Wi-Fi keychain items, known networks and Personal Hotspot browsing and connection.

**History.** The man page is dated November 10, 2016, and a log posted in September 2017 shows the agent on macOS build 16G29.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifi.WiFiAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/WiFiAgent.app/Contents/MacOS/WiFiAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0.34 s in 30 minutes, 0.8 s in the first hour after startup |
| Wakeups, idle desktop | 422 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Wi-Fi tasks airportd hands to the user session, such as join and hotspot notifications, probably fail. (inferred)
- A macOS Mojave user reported that joining an iPhone Personal Hotspot and other Wi-Fi connections failed while WiFiAgent was quitting unexpectedly. ([reported](https://web.archive.org/web/20261118042456/https://discussions.apple.com/thread/250663791), not rechecked)

**Supported way to turn it off.** No supported switch for the agent was found. System Settings \> Wi-Fi has Ask to join networks (Off, Notify, Ask) and Ask to join hotspots (Never, Ask To Join, Automatic).

## Why it gets busy

- Browsing for Personal Hotspot devices, as requests in a 2017 Wi-Fi log show. ([reported](https://pastebin.com/jURm4u1V))
- Relaunching on a non-Apple PC with no Wi-Fi card; one user saw a respawn message in the system log every 30 seconds. ([reported](https://github.com/varszegimarcell/Optiplex-3020-Hackintosh-OpenCore/issues/15))

**Normal or not?** launchd keeps it alive, so expect one instance per logged-in user and a new one after it exits. Apple's copy is /System/Library/CoreServices/WiFiAgent.app, signed as com.apple.wifi.WiFiAgent.

## What you can do

- To stop network or hotspot prompts, in System Settings \> Wi-Fi set Ask to join networks to Off and Ask to join hotspots to Never. **Risk:** No new-network notifications or automatic Personal Hotspot joining; you must choose them yourself. ([documented](https://support.apple.com/guide/mac-help/mh11935/mac))

## What it can reach

- **Entitlements:** 60, among them protected system storage (2), credentials and keys (7), kernel and hardware (2), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.wifi.usernotifications.autohotspot`, `com.apple.usernotifications.delegate.com.apple.wifi.usernotifications.diagnostics`, `com.apple.usernotifications.delegate.com.apple.wifi.usernotifications.join`, `com.apple.usernotifications.delegate.com.apple.wifi.usernotifications.recommend`, `com.apple.wifi.WiFiAgent`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`, `com.apple.private.security.storage.wifi`

**Credentials and keys:** `com.apple.keystore.access-keychain-keys`, `com.apple.keystore.sik.access`, `com.apple.private.corewifi.keychain`, `com.apple.private.system-keychain`, `com.apple.wifi.keychain`, `keychain-access-groups`, `keychain-cloud-circle`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.appleaccount.app-hidden-from-icloud-settings`, `com.apple.private.wifi.known-networks-access`, `com.apple.security.network.server`

**Other:** `com.apple.CompanionLink`, `com.apple.PairingManager.Read`, `com.apple.PairingManager.Write`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.developer.hardened-process`, `com.apple.developer.ubiquity-kvstore-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.corewifi.bssid`, `com.apple.private.corewifi.countrycode`, `com.apple.private.corewifi.internal`, `com.apple.private.corewifi.mac-addr`, `com.apple.private.corewifi.user-agent`, `com.apple.private.lockdownmoded.read`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.notificationcenter-system`, `com.apple.private.octagon`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.sharing.hotspot`, `com.apple.private.ubiquity-kvstore-access`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.sharing.Client`, `com.apple.sharing.Services`, `com.apple.wifi.agent`, `com.apple.wifi.anqp`, `com.apple.wifi.associate`, `com.apple.wifi.auto-hotspot`, `com.apple.wifi.awd`, `com.apple.wifi.bypass-location-services`, `com.apple.wifi.events`, `com.apple.wifi.events.internal`, `com.apple.wifi.events.private`, `com.apple.wifi.ibss`, `com.apple.wifi.preferences`, `com.apple.wifi.priority.id`, `com.apple.wifi.priority.internal`, `com.apple.wifi.scan`, `com.apple.wifi.scan.live`, `com.apple.wifi.tether.browse`, `com.apple.wifi.tether.connect`, `com.apple.wifip2pd`, `com.apple.wifivelocity`, `com.apple.wlan.authentication`

</details>

## launchd jobs

- `com.apple.wifi.WiFiAgent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.wifi.WiFiAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.wifi.WiFiAgent spamming system.log - no Wifi installed](https://github.com/varszegimarcell/Optiplex-3020-Hackintosh-OpenCore/issues/15) (GitHub, 2021-03-18): Respawn loop on a PC without Wi-Fi, which the reporter says ended after a corrected USB map.
2. [WifiAgent quit unexpectedly after MBP2013 Sonoma upgrade](https://www.insanelymac.com/forum/topic/358270-wifiagent-quit-unexpectedly-after-mbp2013-sonoma-upgrade/) (InsanelyMac, 2023-12-18): Crash popups on an unsupported Mac upgraded with OpenCore Legacy Patcher; no replies or fix.

## Not known yet

- What it connects to
- Its files on disk

## Discuss WiFiAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about WiFiAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=WiFiAgent%3A%20&process=WiFiAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22WiFiAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wifiagent.md)
