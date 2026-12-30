---
name: "powerlogHelperd"
summary: "Supports the battery usage display in System Settings (System Preferences in the man page)."
summary_basis: documented
path: "/usr/libexec/powerlogHelperd"
kind: daemon
launchd_labels: ["com.apple.powerlogHelperd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# powerlogHelperd

Supports the battery usage display in System Settings (System Preferences in the man page).

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/powerloghelperd)

## Why is powerlogHelperd using so much CPU?

- On jailbroken iPhones with iOS 13, not on a Mac: repeated CPU spikes to about 90% while the Battery page failed to load. ([github.com](https://github.com/checkra1n/BugTracker/issues/343), reported)

## Is powerlogHelperd a virus?

The genuine powerlogHelperd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.powerlogHelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/powerlogHelperd`.

## Can I disable powerlogHelperd?

- Battery usage charts in System Settings would probably be missing or fail to load. (inferred)
- On jailbroken iPhones with iOS 13, the Battery page hung or did not load when the system killed this process for its memory use. ([github.com](https://github.com/checkra1n/BugTracker/issues/343), reported)

## What does powerlogHelperd do?

A root daemon managed by launchd, not to be run from the command line, it offers the Mach service com.apple.powerlogHelperd.XPCService.xpc and links Apple's private PowerlogCore and PerfPowerMetricMonitor frameworks. Its entitlements cover many areas, such as Bluetooth, display and extended battery data, so it probably helps gather or prepare power data.

**Starts.** On demand.

**Connected with.** Battery settings, Battery usage history (Battery Level, Energy Usage, Screen On Usage).

**History.** The man page is dated February 7, 2020, but a process with this name was reported on iOS 13.2.2 in November 2019.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceExposureNotification`, keyboard and mouse events, `kTCCServiceLiverpool`.
- **Entitlements:** 128, among them private user data (1), protected system storage (4), kernel and hardware (16), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.powerlogHelperd.XPCService.xpc`.

<details><summary>All 128 entitlements</summary>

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
- `com.apple.private.hid.client.admin`
- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.hid.manager.client`
- `com.apple.private.iokit.BDCDataCopy`
- `com.apple.private.iokit.battery-gauging-mitigation`
- `com.apple.private.iokit.batterydata`
- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.iokit.charging-iconography`
- `com.apple.private.iokit.powerlogging`
- `com.apple.private.kernel.global-proc-info`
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
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.systemLaunchDaemonAccess`
- `com.apple.private.cloudkit.systemService`
- `com.apple.private.network.statistics`
- `com.apple.symptom_analytics.network_bitmap`

**Other**

- `application-identifier`
- `backupd-connection-initiate`
- `com.apple.AssistiveTouch`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreTelephony.DataUsageInfo.allow`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.PerfPowerServices.launch-xpc`
- `com.apple.PerfPowerServices.signpost-reading`
- `com.apple.PerformanceTrace.Tracing`
- `com.apple.QuartzCore.debug`
- `com.apple.QuartzCore.displayable-context`
- `com.apple.QuartzCore.get-info`
- `com.apple.QuartzCore.global-capture`
- `com.apple.QuartzCore.secure-capture`
- `com.apple.QuartzCore.secure-mode`
- `com.apple.SystemConfiguration.SCPreferences-write-access`
- `com.apple.accessibility.api`
- `com.apple.afk.user`
- `com.apple.aop.user-client.full-access`
- `com.apple.application-identifier`
- `com.apple.backboard.displaybrightness`
- `com.apple.backboardd.proximityStatusEvent`
- `com.apple.basebandd.xpc.allow`
- `com.apple.batteryintelligenced.batteryanalysis-read`
- `com.apple.bluetooth.system`
- `com.apple.centaurid.xpc`
- `com.apple.computesafeguards.managing.allow`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.diagnosticpipeline.admin`
- `com.apple.diagnosticpipeline.request`
- `com.apple.diagnosticpipeline.tasking.perfpowerservices.config`
- `com.apple.diagnosticpipeline.tasking.perfpowerservices.rapid.config`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboardservices.display-layout-monitor`
- `com.apple.itunesstored.private`
- `com.apple.locationd.activity`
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
- `com.apple.private.LTSStats-read`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.accessories.showallconnections`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.applegraphicsdevicecontrol`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.attentionawareness`
- `com.apple.private.bdc.tasking`
- `com.apple.private.clpc.reporting`
- `com.apple.private.exposure-notification`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.ind.client`
- `com.apple.private.ioaccelmemoryinfo`
- `com.apple.private.ioreporting.access`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.mcc.bwstats-access`
- `com.apple.private.mcc.datacollection-access`
- `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`
- `com.apple.private.memorystatus`
- `com.apple.private.pmgr.nrg.reporting`
- `com.apple.private.power.notifications`
- `com.apple.private.powersource-read`
- `com.apple.private.ppm.superclient`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.usage-tracking`
- `com.apple.private.usernotifications.bundle-identifiers`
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
- `com.apple.symptom_diagnostics.report`
- `com.apple.system-task-ports.name.safe`
- `com.apple.telephonyutilities.callservicesd`
- `com.apple.trial.client`
- `com.apple.trial.status.deployment-environment.allow`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.manager-access`
- `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.powerlogHelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.powerlogHelperd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Powerloghelperd causing massive battery drain](https://github.com/checkra1n/BugTracker/issues/343) (GitHub (checkra1n BugTracker), 2019-11-14): Jailbroken iPhones only: links this process and its memory limit to a Battery page that does not load.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about powerlogHelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=powerlogHelperd%3A%20&process=powerlogHelperd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22powerlogHelperd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
