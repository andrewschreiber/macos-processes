---
name: "perfpowermetricd"
summary: "Probably collects power and performance measurements for Apple's internal power log and other system processes. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/perfpowermetricd"
kind: daemon
launchd_labels: ["com.apple.perfpowermetricd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# perfpowermetricd

Probably collects power and performance measurements for Apple's internal power log and other system processes. Apple does not document it.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about perfpowermetricd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22perfpowermetricd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=perfpowermetricd%3A%20&process=perfpowermetricd) |

## What it does

This root launchd daemon offers the Mach service com.apple.PerfPowerMetricMonitor.xpc and links Apple's private PowerlogCore and PowerlogHelperdOperators frameworks, which suggests it shares a power log system with PerfPowerServices. Its entitlements allow, but do not prove, access to extended battery data, performance tracing, and display, Bluetooth and cellular data.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.perfpowermetricd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/perfpowermetricd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceExposureNotification`, keyboard and mouse events, `kTCCServiceLiverpool`.
- **Entitlements:** 128, among them private user data (1), protected system storage (4), kernel and hardware (16), Network and iCloud (13). They show what it may do, not what it does.
- **Mach services:** `com.apple.PerfPowerMetricMonitor.xpc`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`, `com.apple.private.security.storage.FileProvider`, `com.apple.private.security.storage.Spotlight`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware:** `com.apple.aop.hid-device.user-client`, `com.apple.hid.manager.user-access-privileged`, `com.apple.hid.manager.user-access-protected`, `com.apple.private.hid.client.admin`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.hid.manager.client`, `com.apple.private.iokit.BDCDataCopy`, `com.apple.private.iokit.battery-gauging-mitigation`, `com.apple.private.iokit.batterydata`, `com.apple.private.iokit.batterydataprecise`, `com.apple.private.iokit.charging-iconography`, `com.apple.private.iokit.powerlogging`, `com.apple.private.kernel.global-proc-info`, `com.apple.private.kernel.read-write-trial-experiment-factors`, `com.apple.private.kernel.userspacereboot-info-read-only`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-services`, `com.apple.icloud.searchpartyd.beaconmanager`, `com.apple.networkrelay.deviceMonitor`, `com.apple.networkrelay.devices.read`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemLaunchDaemonAccess`, `com.apple.private.cloudkit.systemService`, `com.apple.private.network.statistics`, `com.apple.symptom_analytics.network_bitmap`

**Other:** `application-identifier`, `backupd-connection-initiate`, `com.apple.AssistiveTouch`, `com.apple.CommCenter.fine-grained`, `com.apple.CoreTelephony.DataUsageInfo.allow`, `com.apple.PerfPowerServices.data-donation`, `com.apple.PerfPowerServices.launch-xpc`, `com.apple.PerfPowerServices.signpost-reading`, `com.apple.PerformanceTrace.Tracing`, `com.apple.QuartzCore.debug`, `com.apple.QuartzCore.displayable-context`, `com.apple.QuartzCore.get-info`, `com.apple.QuartzCore.global-capture`, `com.apple.QuartzCore.secure-capture`, `com.apple.QuartzCore.secure-mode`, `com.apple.SystemConfiguration.SCPreferences-write-access`, `com.apple.accessibility.api`, `com.apple.afk.user`, `com.apple.aop.user-client.full-access`, `com.apple.application-identifier`, `com.apple.backboard.displaybrightness`, `com.apple.backboardd.proximityStatusEvent`, `com.apple.basebandd.xpc.allow`, `com.apple.batteryintelligenced.batteryanalysis-read`, `com.apple.bluetooth.system`, `com.apple.centaurid.xpc`, `com.apple.computesafeguards.managing.allow`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.diagnosticpipeline.admin`, `com.apple.diagnosticpipeline.request`, `com.apple.diagnosticpipeline.tasking.perfpowerservices.config`, `com.apple.diagnosticpipeline.tasking.perfpowerservices.rapid.config`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.itunesstored.private`, `com.apple.locationd.activity`, `com.apple.locationd.status`, `com.apple.lsapplicationproxy.deviceidentifierforvendor`, `com.apple.mkb.usersession.info`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.nfcacd.hwmanager`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.powerd.extendedbattery`, `com.apple.powerlog.PPSFeatureFlagReader.launch-xpc`, `com.apple.powerui.smartcharging`, `com.apple.private.LTSStats-read`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.accessories.showallconnections`, `com.apple.private.accounts.allaccounts`, `com.apple.private.applegraphicsdevicecontrol`, `com.apple.private.applesmc.user-access`, `com.apple.private.attentionawareness`, `com.apple.private.bdc.tasking`, `com.apple.private.clpc.reporting`, `com.apple.private.exposure-notification`, `com.apple.private.externalaccessory.showallaccessories`, `com.apple.private.ind.client`, `com.apple.private.ioaccelmemoryinfo`, `com.apple.private.ioreporting.access`, `com.apple.private.logging.diagnostic`, `com.apple.private.mcc.bwstats-access`, `com.apple.private.mcc.datacollection-access`, `com.apple.private.mediaexperience.personallyidentifiableinformation.allow`, `com.apple.private.memorystatus`, `com.apple.private.pmgr.nrg.reporting`, `com.apple.private.power.notifications`, `com.apple.private.powersource-read`, `com.apple.private.ppm.superclient`, `com.apple.private.roots-installed-read-only`, `com.apple.private.usage-tracking`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.private.xpc.allowed-get-service-name`, `com.apple.private.xpc.launchd.service-stats`, `com.apple.runningboard.process-state`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-groups`, `com.apple.security.temporary-exception.sbpl`, `com.apple.symptom_analytics.query`, `com.apple.symptom_analytics.refresh`, `com.apple.symptom_diagnostics.report`, `com.apple.system-task-ports.name.safe`, `com.apple.telephonyutilities.callservicesd`, `com.apple.trial.client`, `com.apple.trial.status.deployment-environment.allow`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.manager-access`, `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.perfpowermetricd` (daemon): `/System/Library/LaunchDaemons/com.apple.perfpowermetricd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss perfpowermetricd

Seen it use too much CPU, or know what is missing here? [Open an issue about perfpowermetricd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=perfpowermetricd%3A%20&process=perfpowermetricd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22perfpowermetricd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/perfpowermetricd.md)
