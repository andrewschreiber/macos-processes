---
name: "nsurlsessiond"
summary: "Carries out background downloads and uploads for apps and macOS services, even when the requesting app is not running."
summary_basis: documented
path: "/usr/libexec/nsurlsessiond"
kind: daemon and agent
launchd_labels: ["com.apple.nsurlsessiond","com.apple.nsurlsessiond_privileged"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nsurlsessiond

Carries out background downloads and uploads for apps and macOS services, even when the requesting app is not running.

macOS 13 to 27 · Macs and VMs · daemon and agent, runs as the logged-in user or \_nsurlsessiond

[Web page with charts](https://usesour.com/docs/macos/nsurlsessiond)

## Why it gets busy

- A macOS upgrade is downloading. One user on macOS 26.7.3 saw 17.80 GB on a single connection, which the log attributed to softwareupdated. ([github.com](https://github.com/kevinabouhanna/NetworkMonitor/issues/809), reported)
- iCloud is syncing, or the App Store or macOS is downloading apps and system assets. ([monkeybreadsoftware.com](https://www.monkeybreadsoftware.com/URLSessionMonitor/), reported)
- Transfers marked as not urgent start in good conditions, such as when the device is plugged in or on Wi-Fi. ([developer.apple.com](https://developer.apple.com/documentation/foundation/downloading-files-in-the-background.md), documented)
- A third-party app may be the source. One user reported more than 75 GB of traffic that stopped after removing Microsoft Office. The cause was not confirmed. ([developer.apple.com](https://developer.apple.com/forums/thread/774246), reported)

**Normal or not?** Large traffic can be normal during a macOS upgrade, because the download is counted here. The unified log can name the app or service that owns a connection.

## What you can do

- Find the owner first. In Terminal, run: log show --last 1h --info --predicate 'process == "nsurlsessiond"' and look for bundle IDs near the time of the traffic. **Risk:** Only reads the log. URLs and file paths may show as \<private\>. ([github.com](https://github.com/kevinabouhanna/NetworkMonitor/issues/809), inferred)
- Use URLSession Monitor, a third-party app for macOS 14.4 or later, to list transfers by app. **Risk:** While installed, its optional logging profile writes full URLs of all apps' background transfers to the system log. ([monkeybreadsoftware.com](https://www.monkeybreadsoftware.com/URLSessionMonitor/), reported)
- On a limited connection, open System Settings \> Wi-Fi, click Details next to the connected network, and turn on Low Data Mode. **Risk:** It applies to that network, not only to this process. Apple's page does not say how it affects nsurlsessiond. ([support.apple.com](https://support.apple.com/guide/mac-help/wi-fi-settings-on-mac-mh11935/mac), documented)
- If the owner is a third-party app, ask its developer or remove the app as a test. Apple staff sent one user with heavy traffic to the vendor. **Risk:** You lose the app while it is removed. Save its data first. ([developer.apple.com](https://developer.apple.com/forums/thread/774246), reported)

## Is nsurlsessiond a virus?

The genuine nsurlsessiond is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.nsurlsessiond"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nsurlsessiond`.

## Can I disable nsurlsessiond?

- Background downloads and uploads from apps would probably stop making progress. ([developer.apple.com](https://developer.apple.com/documentation/foundation/downloading-files-in-the-background.md), inferred)
- App Store and iCloud transfers that use it would likely stall. ([monkeybreadsoftware.com](https://www.monkeybreadsoftware.com/URLSessionMonitor/), inferred)

## What does nsurlsessiond do?

macOS runs two copies: an agent for the logged-in user, and a privileged daemon under the \_nsurlsessiond account. Apple's man page says there are no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** Software Update, App Store downloads, iCloud Drive, iCloud sync for Photos, Notes and Reminders, Third-party apps with background transfers.

**History.** The man page is dated February 11, 2013.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11.8 MB in 2 copies |
| CPU time, idle desktop | 0.11 s in 30 minutes, 2.89 s in the first hour after startup |
| Wakeups, idle desktop | 795 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.9 to 3.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 24, among them protected system storage (5), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** `com.apple.nsurlsessiond`, `com.apple.nsurlsessiond-launchondemand`.
- **Network:** It connects over HTTP or HTTPS to whatever servers the requesting apps and services specify, so there is no single expected host.

<details><summary>All 24 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.containers`
- `com.apple.rootless.storage.MobileAssetDownload`
- `com.apple.rootless.storage.com.apple.MobileAsset.DuetExpertCenterAsset`
- `com.apple.rootless.storage.nsurlsessiond`
- `com.apple.rootless.volume.Update`

**Network and iCloud**

- `com.apple.networkd.configure_connection_pool`
- `com.apple.networkd.join_connection_pool`
- `com.apple.networkd.set_account_identifier`
- `com.apple.private.cfnetwork.har-capture-delegation`
- `com.apple.private.dark-wake-network-reachability`
- `com.apple.private.network.socket-delegate`
- `com.apple.runningboard.assertions.cfnetwork`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.application-identifier`
- `com.apple.chronoservices`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.private.MobileContainerManager.allowed`
- `com.apple.private.MobileContainerManager.userManagedAssets`
- `com.apple.private.STRemoteExtractor.privileged`
- `com.apple.private.SZExtractor.privileged`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.vfs.entitled-reserve-access`
- `com.apple.runningboard.process-state`
- `com.apple.usermanagerd.persona.background`

</details>

## Files

- `/var/folders/zz/`: A randomly named subfolder here, owned by \_nsurlsessiond, is reported as its temporary folder. Some users could not delete it even as root. ([source](https://appletoolbox.com/nsurlsessiond-high-cpu-bandwidth-usage/))

## launchd jobs

- `com.apple.nsurlsessiond` (agent): `/System/Library/LaunchAgents/com.apple.nsurlsessiond.plist`
- `com.apple.nsurlsessiond_privileged` (daemon): `/System/Library/LaunchDaemons/com.apple.nsurlsessiond.plist`

## Security history

- [CVE-2023-32437](https://support.apple.com/en-us/106333), fixed in macOS Ventura 13.4: An app may be able to break out of its sandbox. Apple's entry names the NSURLSession component, not the nsurlsessiond process. Apple names the component NSURLSession, not this process.

## Discussion elsewhere

1. [Completed macOS upgrade stays under nsurlsessiond when the log names softwareupdated](https://github.com/kevinabouhanna/NetworkMonitor/issues/809) (GitHub, 2026-11-27): Traces a 17.8 GB connection to Software Update with log evidence.
2. [Reproduce attribution of background URLSession sockets to their owners](https://github.com/kevinabouhanna/NetworkMonitor/pull/768) (GitHub, 2026-11-26): Shows by test that one daemon process serves several apps, and how to match each connection.
3. [URLSession Monitor](https://www.monkeybreadsoftware.com/URLSessionMonitor/) (Monkeybread Software, 2026-12-29): Lists background transfers by app, with notes on hidden URLs in the log.
4. [Excessive Data Consumption by nsurlsessiond on macOS When Microsoft Office is Installed](https://developer.apple.com/forums/thread/774246) (Apple Developer Forums, 2025-02): One report of heavy traffic linked to a third-party app, with a short Apple staff reply.
5. [Energy Efficiency Guide for Mac Apps: Schedule Background Networking](https://developer.apple.com/legacy/library/documentation/Performance/Conceptual/power_efficiency_guidelines_osx/SchedulingNetworkActivity.html) (Apple Developer Documentation Archive, 2016-09-13): Explains why Apple moves transfers out of apps, and when the system retries or defers them.

## What is missing

A supported way to turn it off, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about nsurlsessiond](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nsurlsessiond%3A%20&process=nsurlsessiond) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nsurlsessiond%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
