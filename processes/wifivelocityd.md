---
name: "wifivelocityd"
summary: "Background helper that performs actions needing system-level access for Apple's WiFiVelocity framework."
summary_basis: documented
path: "/usr/libexec/wifivelocityd"
kind: daemon
launchd_labels: ["com.apple.wifivelocityd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# wifivelocityd

Background helper that performs actions needing system-level access for Apple's WiFiVelocity framework.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/wifivelocityd)

## Why it gets busy

- A sysdiagnose is being collected, which runs this daemon to test Wi-Fi, a security researcher reported in 2021. (reported)
- Network tests are running, such as the traceroute one macOS Ventura user reported. ([discussions.apple.com](https://web.archive.org/web/20261116110205/https://discussions.apple.com/thread/254693737), reported, not rechecked)

## Is wifivelocityd a virus?

The genuine wifivelocityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifivelocityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wifivelocityd`.

## Can I disable wifivelocityd?

- Wi-Fi tests and Wi-Fi data in diagnostic reports are probably incomplete. (inferred)

**`launchctl disable`** (`com.apple.wifivelocityd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does wifivelocityd do?

This launchd daemon runs as root, takes requests over XPC, and is probably for Wi-Fi diagnostics, as its entitlements cover Wi-Fi management, live scans, log capture, sysdiagnose and network symptom data. A security researcher reported in 2021 that the Wi-Fi diagnostics app also triggers it and that macOS starts it periodically to test Wi-Fi; Apple's man page does not say which apps use it.

**Starts.** On demand.

**Connected with.** Wi-Fi, Wireless Diagnostics, sysdiagnose.

**History.** The man page is dated February 24, 2016. Forum users wrote about the daemon in macOS Sierra in November 2016. Apple fixed a flaw listed under its name in macOS Catalina 10.15.3.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Entitlements:** 40, among them protected system storage (1), credentials and keys (1), kernel and hardware (4), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.wifivelocityd.usernotification`, `com.apple.wifivelocityd`.
- **Network:** A user on macOS Ventura reported that it called traceroute against captive.apple.com, Apple's connectivity check host. Its entitlements allow outgoing and incoming connections, but no Apple page found lists them.

<details><summary>All 40 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.wifi`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.developer.driverkit.userclient-access`
- `com.apple.private.driverkit.driver-access`
- `com.apple.security.iokit-user-client-class`
- `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`
- `com.apple.security.network.server`
- `com.apple.symptom_analytics.network_bitmap`

**Other**

- ` com.apple.private.spindump.cli`
- `com.apple.CompanionLink`
- `com.apple.bluetooth.system`
- `com.apple.corecapture.manager-access`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.developer.hardened-process`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.managedconfiguration.profiled.profile-list-read`
- `com.apple.private.corewifi.bssid`
- `com.apple.private.corewifi.countrycode`
- `com.apple.private.corewifi.internal`
- `com.apple.private.diagnostics`
- `com.apple.private.logging.admin`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.sysdiagnose`
- `com.apple.private.ubiquity-kvstore-access`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.wifianalytics`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.symptom_analytics.configure`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_analytics.refresh`
- `com.apple.symptom_analytics.reset`
- `com.apple.symptoms.NetDomains.admin`
- `com.apple.wifi.bypass-location-services`
- `com.apple.wifi.manager-access`
- `com.apple.wifi.scan.live`
- `com.apple.wifi.temporary_log`
- `com.apple.wlan.authentication`

</details>

## launchd jobs

- `com.apple.wifivelocityd` (daemon): `/System/Library/LaunchDaemons/com.apple.wifivelocityd.plist`

## Security history

- [CVE-2020-3838](https://support.apple.com/en-us/HT210919), fixed in macOS Catalina 10.15.3, Security Update 2020-001 Mojave, Security Update 2020-001 High Sierra: An application may be able to execute arbitrary code with system privileges.
- [CVE-2021-30655](https://support.apple.com/en-us/HT212325), fixed in macOS Big Sur 11.3: An application may be able to execute arbitrary code with system privileges. Apple names the component Wi-Fi, not this process.

## Discussion elsewhere

1. [Suspicious activity? Why is wifivelocityd calling traceroute?](https://web.archive.org/web/20261116110205/https://discussions.apple.com/thread/254693737) (Apple Community, archived copy): A user's report of the daemon calling traceroute on macOS Ventura.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about wifivelocityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifivelocityd%3A%20&process=wifivelocityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifivelocityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
