---
name: "wifip2pd"
summary: "Manages peer-to-peer Wi-Fi discovery and data links between nearby devices without a router, and sets up the interface for them."
summary_basis: documented
path: "/usr/libexec/wifip2pd"
kind: daemon
launchd_labels: ["com.apple.wifip2pd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# wifip2pd

Manages peer-to-peer Wi-Fi discovery and data links between nearby devices without a router, and sets up the interface for them.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | AirDrop, Peer-to-peer Wi-Fi in apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about wifip2pd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifip2pd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifip2pd%3A%20&process=wifip2pd) |

## What it does

A root daemon run by launchd; Apple's man page says it has no configuration options and users should not run it manually. Its entitlements and frameworks refer to AWDL, Apple's own peer-to-peer Wi-Fi protocol, and Wi-Fi Aware (NAN), and third-party driver developers place it between awdl0 and the sharing services AirDrop uses.

**History.** The man page is dated October 22, 2019. No source found states the first macOS version with the daemon.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.wifip2pd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/wifip2pd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.wifip2pd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- AirDrop over direct Wi-Fi would probably fail, as one monitoring tool lists the daemon as a stage in the AWDL path. ([inferred](https://github.com/Harshshah6/awdl-monitor))
- Other peer-to-peer Wi-Fi discovery and data links would probably stop. (inferred)

**Supported way to turn it off.** No switch for the daemon itself was found. AirDrop, one feature tied to it, can be turned off by clicking its icon in Control Center.

## Why it gets busy

- Probably nearby-device discovery and direct transfers, such as AirDrop. No source found measures its load. (inferred)

## What you can do

- If Wi-Fi slows or latency spikes, turn AirDrop off and compare. One user on a macOS 27.2 beta said this stopped the spikes while AWDL stayed active, but did not name wifip2pd. **Risk:** Nearby devices cannot AirDrop files to the Mac. ([reported](https://developer.apple.com/forums/thread/847171), not rechecked)

## What it can reach

- **Entitlements:** 55, among them protected system storage (1), credentials and keys (1), kernel and hardware (4), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.wifip2pd.UserNotification`, `com.apple.wifip2pd`.
- **Network:** Developer logs show it setting the MAC address of awdl0, the AWDL interface. No source found describes it contacting internet servers.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.os_eligibility.readonly`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.driverkit.driver-access`, `com.apple.private.kernel.global-proc-info`, `com.apple.private.kernel.sysctl.bootargs`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.networkd_privileged`

**Other:** ` com.apple.security.app-sandbox`, `com.apple.MobileInternetSharing.allow`, `com.apple.PerfPowerServices.data-donation`, `com.apple.QuartzCore.debug`, `com.apple.QuartzCore.displayable-context`, `com.apple.QuartzCore.secure-mode`, `com.apple.SystemConfiguration.SCDynamicStore-write-access`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.appletv.pbs.bulletin-service-access`, `com.apple.bluetooth.system`, `com.apple.bluetooth.tds`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.managedconfiguration.profiled.configurationprofiles`, `com.apple.private.ckks`, `com.apple.private.coreservices.canmapbundleidtouuid`, `com.apple.private.corewifi.bssid`, `com.apple.private.corewifi.internal`, `com.apple.private.darwin-notification.restrict-post.wifip2p.awdl.AWDLDiscoveryTimeout`, `com.apple.private.nehelper.privileged`, `com.apple.private.notificationcenter-system`, `com.apple.private.power.notifications`, `com.apple.private.restrict-post.wifip2p.notificationResponse`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.skywalk.observe-all`, `com.apple.private.skywalk.observe-stats`, `com.apple.private.skywalk.register-user-pipe`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.usernotifications.forwarding`, `com.apple.private.wifianalytics`, `com.apple.private.wifianalytics.11axperfstudy`, `com.apple.private.wifianalytics.test`, `com.apple.rapport.RegenerateIdentity`, `com.apple.runningboard.assertions.WiFiAware`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.ts.mach-task-name`, `com.apple.security.ts.springboard-services`, `com.apple.springboard.launchapplications`, `com.apple.trial.client`, `com.apple.wifi_awdl.event_monitor`, `com.apple.wifi_nan.event_monitor`, `com.apple.wifip2p.daemon_monitor`, `com.apple.wlan.authentication`, `platform-application`

</details>

## Management profile keys

- `allowAirDrop`: When false, users cannot use AirDrop. Requires macOS 10.13 or later. Apple does not say it stops this daemon. ([source](https://developer.apple.com/documentation/devicemanagement/restrictions))

## launchd jobs

- `com.apple.wifip2pd` (daemon): `/System/Library/LaunchDaemons/com.apple.wifip2pd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [MT7922 + AMD + 26.7.3: AirDrop data never flows over awdl0](https://github.com/Dino-VN/MtkWireless/issues/10) (GitHub, 2026-11-21): Traces an AirDrop failure to missing awdl0 network entries with a third-party driver, not Apple Wi-Fi hardware.
2. [Apple Watch Auto Unlock: what is missing, and a plan to find out](https://github.com/retropineaple/ForbiddenItlwm/issues/85) (GitHub, 2026-11-20): Shows wifip2pd logs about the awdl0 MAC address on a Mac with a third-party Wi-Fi driver.

## Not known yet

- How to tell normal work from a problem
- Its files on disk

## Discuss wifip2pd

Seen it use too much CPU, or know what is missing here? [Open an issue about wifip2pd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=wifip2pd%3A%20&process=wifip2pd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22wifip2pd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/wifip2pd.md)
