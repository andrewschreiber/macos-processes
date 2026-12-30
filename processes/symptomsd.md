---
name: "symptomsd"
summary: "Runs Apple's private Symptom Framework service, collecting system and network analytics and serving the per-process traffic statistics that netusage shows."
summary_basis: documented
path: "/usr/libexec/symptomsd"
kind: daemon
launchd_labels: ["com.apple.symptomsd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# symptomsd

Runs Apple's private Symptom Framework service, collecting system and network analytics and serving the per-process traffic statistics that netusage shows.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_networkd |
| Starts | On demand |
| Connected with | netusage command, Network usage statistics, Wi-Fi |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about symptomsd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22symptomsd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=symptomsd%3A%20&process=symptomsd) |

## What it does

launchd starts it as a daemon under the \_networkd account; its man page says it has no configuration options and that users should not run it manually. Its entitlements also cover network statistics, Wi-Fi events and network interface control.

**History.** An Apple Community thread title places it on Macs as early as OS X El Capitan; its current man page is dated February 14, 2017.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.symptomsd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/symptomsd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.7 MB |
| CPU time, idle desktop | 0.09 s in 30 minutes, 0.6 s in the first hour after startup |
| Wakeups, idle desktop | 306 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.6 to 2.7 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.symptomsd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- netusage would probably fail to show or manage traffic statistics, because its man page says it interfaces with symptomsd. ([inferred](https://www.unix.com/man-page/mojave/1/netusage/))

## Why it gets busy

**Normal or not?** Log lines such as \\"defusing ticker tickerFatal\\" come from its network analytics; an Apple engineer called one such line a symptom, not a cause, of the problem being investigated.

## What it can reach

- **Entitlements:** 42, among them protected system storage (1), kernel and hardware (1), Network and iCloud (11). They show what it may do, not what it does.
- **Mach services:** `com.apple.resource_notify.host`, `com.apple.symptom_analytics`, `com.apple.symptoms.symptomsd.managed_events`, `com.apple.usymptomsd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SymptomFramework`

**Kernel and hardware:** `com.apple.private.iokit.powermanagement.read-assertions`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.networkd.advisory_socket`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.private.network.interface-control`, `com.apple.private.network.statistics`, `com.apple.private.networkextension.configuration`, `com.apple.private.networkserviceproxy`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `application-identifier`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.awdd.manager-access`, `com.apple.locationd.activity`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.status`, `com.apple.private.CoreAnalytics.ObserveEvents.allow`, `com.apple.private.associated-domains`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-write`, `com.apple.private.coreservices.canmapbundleidtouuid`, `com.apple.private.corewifi`, `com.apple.private.corewifi.bssid`, `com.apple.private.logging.admin`, `com.apple.private.nehelper.privileged`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.script-restrictions`, `com.apple.symptom_analytics.configure`, `com.apple.symptom_analytics.query`, `com.apple.symptom_analytics.refresh`, `com.apple.symptom_analytics.writer`, `com.apple.symptom_diagnostics.private`, `com.apple.symptom_diagnostics.report`, `com.apple.symptomsd.distributed.NDF`, `com.apple.wifi.bypass-location-services`, `com.apple.wifi.events`, `com.apple.wifi.manager-access`

</details>

## Files

- `/private/var/networkd/db/netusage.sqlite`: Per-program network usage database on macOS 11 and later. The source does not name symptomsd; the link is inferred from the netusage man page. ([source](https://github.com/ydkhatri/mac_apt/blob/master/plugins/netusage.py))
- `/private/var/networkd/netusage.sqlite`: Same database on macOS 10.15 and earlier. ([source](https://github.com/ydkhatri/mac_apt/blob/master/plugins/netusage.py))

## launchd jobs

- `com.apple.symptomsd` (daemon): `/System/Library/LaunchDaemons/com.apple.symptomsd.plist`

## Security history

- [CVE-2018-4203](https://support.apple.com/en-us/HT209139), fixed in macOS Mojave 10.14: An application may be able to read restricted memory. Apple names the component Symptom Framework, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [AirportItlwm (Tahoe): populate RSSI and noise in LqmBeaconUpdate and fix struct layout](https://github.com/laobamac/itlwm/pull/55) (GitHub, 2026-11-09): Shows repeated RSSI errors logged when a third-party Wi-Fi driver supplies zeroed link metrics.
2. [What does the defuseTicker log mean](https://developer.apple.com/forums/thread/664288) (Apple Developer Forums, 2020-10): An Apple engineer explains a symptomsd log line about network flows.
3. [ZDI-18-1344](https://www.zerodayinitiative.com/advisories/ZDI-18-1344/) (Zero Day Initiative, 2018-11-05): Ties CVE-2018-4203 to usymptomsd and gives the disclosure timeline.
4. [netusage(1) mojave man page](https://www.unix.com/man-page/mojave/1/netusage/) (unix.com): Documents the command that reads traffic statistics through symptomsd.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to

## Discuss symptomsd

Seen it use too much CPU, or know what is missing here? [Open an issue about symptomsd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=symptomsd%3A%20&process=symptomsd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22symptomsd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/symptomsd.md)
