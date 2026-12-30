---
name: "PerfPowerServices"
summary: "Manages the structured log archives of the Mac's power and performance data for later retrieval."
summary_basis: documented
path: "/usr/libexec/PerfPowerServices"
kind: daemon
launchd_labels: ["com.apple.PerfPowerServices"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# PerfPowerServices

Manages the structured log archives of the Mac's power and performance data for later retrieval.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/perfpowerservices)

## Why is PerfPowerServices using so much CPU?

- A background task database that grows without limit. On one Mac with a macOS 27 developer beta, it reached 34 GB with this process at 51% CPU, while two App Store tasks reran nonstop. ([dev.to](https://dev.to/azaek/how-a-34-gb-log-filled-my-macs-disk-and-how-i-found-it-1d4j), reported)
- A large BatteryLife database. One user on macOS 15.7.3 saw spikes to 77% CPU at 255 MB and suspected a trim and archive loop; the AlDente team could not reproduce it. ([github.com](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1727), reported)
- On non-Apple hardware and some VMs with macOS 15.4 or later, VirtualSMC returned wrong errors for missing SMC keys, so the process kept relisting them at about 70% CPU. ([github.com](https://github.com/acidanthera/bugtracker/issues/2480), reported)

**Normal or not?** One user with long spikes saw it stay below 1% CPU once the trigger was gone, with occasional brief bursts while it trimmed its database. In reported problem cases, high CPU lasted for minutes and came back, or a database file kept growing.

## What you can do

- If dasd is also stuck at high CPU on macOS 27, back up CurrentBackgroundProcessingDB.BGSQL, delete it with its -wal and -shm files, and restart at once. **Risk:** Deletes a system file in use, and a wrong path can delete the wrong one. Make a full backup first. The article calls the cause unknown and does not name PerfPowerServices. ([osxdaily.com](https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/), reported)
- Quit any battery charge limiter such as AlDente and watch for some minutes whether CPU use drops. **Risk:** The charge limit may not be enforced meanwhile. The link rests on one user's report, which the developer could not reproduce. ([github.com](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1727), reported)
- On a VM or non-Apple hardware with VirtualSMC, update to a build that includes commit 03ff310, which corrects the error code for missing SMC keys. **Risk:** Not for Apple hardware. Two later VM users still had problems with version 1.3.6; one said the VM got stuck at boot after a related change to its SMC device setting. ([github.com](https://github.com/acidanthera/bugtracker/issues/2480), reported)

## Is PerfPowerServices a virus?

The genuine PerfPowerServices is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.PerfPowerServices"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/PerfPowerServices`.

## Can I disable PerfPowerServices?

- New records would probably stop being added to the PowerLog archives, leaving gaps in tools that read them. (inferred)

**`launchctl disable`** (`com.apple.PerfPowerServices`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does PerfPowerServices do?

launchd starts this daemon as root and keeps it alive; its Mach services carry the powerlog name, and it uses Apple's PowerlogCore framework. Users who traced its activity tie it to the PowerLog databases in /private/var/db/powerlog.

**Starts.** Kept running by launchd.

**Connected with.** Battery and power usage records, PowerLog databases, Performance diagnostics.

**History.** The man page, already in macOS 10.14 Mojave, is dated March 26, 2018, and still is in macOS 27.3.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.6 MB |
| CPU time, idle desktop | 0.57 s in 30 minutes, 2.39 s in the first hour after startup |
| Wakeups, idle desktop | 75 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5.5 to 5.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceExposureNotification`, `kTCCServiceLiverpool`.
- **Entitlements:** 116, among them private user data (1), protected system storage (4), kernel and hardware (17), Network and iCloud (9). They show what it may do, not what it does.
- **Mach services:** `com.apple.powerlog.plxpclogger.xpc`, `com.apple.powerlog_mover`.

<details><summary>All 116 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.FileProvider`
- `com.apple.private.security.storage.Spotlight`
- `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware**

- `com.apple.aop.hid-device.user-client`
- `com.apple.hid.manager.user-access-privileged`
- `com.apple.hid.manager.user-access-protected`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.manager.client`
- `com.apple.private.iokit.BDCDataCopy`
- `com.apple.private.iokit.battery-gauging-mitigation`
- `com.apple.private.iokit.batterydata`
- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.iokit.charging-iconography`
- `com.apple.private.iokit.powerlogging`
- `com.apple.private.iokit.soc-limit`
- `com.apple.private.kernel.global-proc-info`
- `com.apple.private.kernel.jetsam`
- `com.apple.private.kernel.read-write-trial-experiment-factors`
- `com.apple.private.kernel.userspacereboot-info-read-only`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-services`
- `com.apple.icloud.searchpartyd.beaconmanager`
- `com.apple.networkrelay.deviceMonitor`
- `com.apple.networkrelay.devices.read`
- `com.apple.private.network.ipsec-wake-packet`
- `com.apple.private.network.statistics`
- `com.apple.symptom_analytics.network_bitmap`

**Other**

- `application-identifier`
- `backupd-connection-initiate`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreTelephony.DataUsageInfo.allow`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.PerfPowerServices.launch-xpc`
- `com.apple.PerfPowerServices.signpost-reading`
- `com.apple.PerformanceTrace.Tracing`
- `com.apple.QuartzCore.displayable-context`
- `com.apple.QuartzCore.get-info`
- `com.apple.QuartzCore.global-capture`
- `com.apple.QuartzCore.secure-capture`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.accessibility.api`
- `com.apple.afk.user`
- `com.apple.aop.user-client.full-access`
- `com.apple.basebandd.xpc.allow`
- `com.apple.batteryintelligenced.batteryanalysis-read`
- `com.apple.bluetooth.system`
- `com.apple.centaurid.xpc`
- `com.apple.computesafeguards.managing.allow`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.diagnosticpipeline.admin`
- `com.apple.diagnosticpipeline.request`
- `com.apple.diagnosticpipeline.tasking.perfpowerservices.config`
- `com.apple.diagnosticpipeline.tasking.perfpowerservices.config.bdc`
- `com.apple.diagnosticpipeline.tasking.perfpowerservices.rapid.config`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.hidpreferences.privileged - 2`
- `com.apple.itunesstored.private`
- `com.apple.locationd.status`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.mkb.usersession.info`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.nfcacd.hwmanager`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.se`
- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.powerd.extendedbattery`
- `com.apple.powerlog.PPSFeatureFlagReader.launch-xpc`
- `com.apple.powerui.smartcharging`
- `com.apple.private.CoreAnalytics.ManagementCommands.allow`
- `com.apple.private.accessories.showallconnections`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.attentionawareness`
- `com.apple.private.bdc.tasking`
- `com.apple.private.clpc.reporting`
- `com.apple.private.dmm.service`
- `com.apple.private.exposure-notification`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.ind.client`
- `com.apple.private.ioreporting.access`
- `com.apple.private.mako.status`
- `com.apple.private.mcc.bwstats-access`
- `com.apple.private.mcc.datacollection-access`
- `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`
- `com.apple.private.memorystatus`
- `com.apple.private.osanalytics.defaults.allow`
- `com.apple.private.pmgr.nrg.reporting`
- `com.apple.private.power.notifications`
- `com.apple.private.powersource-read`
- `com.apple.private.ppm.superclient`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.write-kr-experiment-factors`
- `com.apple.private.xpc.allowed-get-service-name`
- `com.apple.private.xpc.launchd.service-stats`
- `com.apple.runningboard.process-state`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_analytics.refresh`
- `com.apple.system-task-ports.name.safe`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.trial.status.deployment-environment.allow`
- `com.apple.wifi.manager-access`
- `com.apple.wifip2pd`
- `vm-pressure-level`

</details>

## Files

- `/private/var/db/powerlog/Library/BatteryLife/CurrentPowerlog.PLSQL`: Current power log (SQLite), including battery data such as the cycle count. ([source](https://github.com/jsavyasachi/mac-battery-cycle-history))
- `/private/var/db/powerlog/Library/BatteryLife/Archives/`: Older power logs. One project says that they go back several weeks to months. ([source](https://github.com/jsavyasachi/mac-battery-cycle-history))
- `/private/var/db/powerlog/Library/PerfPowerTelemetry/BackgroundProcessing/CurrentBackgroundProcessingDB.BGSQL`: Records of background tasks; grew to 34 GB in one macOS 27 beta report. ([source](https://dev.to/azaek/how-a-34-gb-log-filled-my-macs-disk-and-how-i-found-it-1d4j))
- `/private/var/db/powerlog/Library/PerfPowerTelemetry/ExtendedPersistence/CurrentLog.EPSQL`: Another telemetry database. The source lists its -wal file but does not explain its contents. ([source](https://dev.to/azaek/how-a-34-gb-log-filled-my-macs-disk-and-how-i-found-it-1d4j))

## launchd jobs

- `com.apple.PerfPowerServices` (daemon): `/System/Library/LaunchDaemons/com.apple.PerfPowerServices.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [\[VirtualSMC.kext\] Missing SMC keys make PerfPowerServices takes 70% CPU on Sequoia 15.4](https://github.com/acidanthera/bugtracker/issues/2480) (GitHub, 2025-04-02): Profiles the process and explains the SMC key loop. For VMs and non-Apple hardware only.
2. [How a 34 GB log filled my Mac's disk, and how I found it](https://dev.to/azaek/how-a-34-gb-log-filled-my-macs-disk-and-how-i-found-it-1d4j) (DEV Community, 2026-10-16): How to find which background tasks fill the database, with row counts and write rates.
3. [PerfPowerServices spikes to 77% CPU due to PowerLog database bloat — triggered by AlDente polling](https://github.com/AppHouseKitchen/AlDente-Battery_Care_and_Monitoring/issues/1727) (GitHub, 2026-03-12): Archive sizes by day, before and after tests, and the developer's failed attempt to reproduce it.
4. [Sequoia 15.4 high CPU usage](https://www.insanelymac.com/forum/topic/360820-sequoia-154-high-cpu-usage/) (InsanelyMac, 2025-03-24): Forum thread where several users of non-Apple hardware compared logs before the VirtualSMC fix.

## What is missing

A supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about PerfPowerServices](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=PerfPowerServices%3A%20&process=PerfPowerServices) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22PerfPowerServices%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
