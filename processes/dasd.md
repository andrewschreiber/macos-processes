---
name: "dasd"
summary: "Decides when macOS background jobs, such as automatic backups and maintenance, run, based on heat, power and device activity."
summary_basis: reported
path: "/usr/libexec/dasd"
kind: daemon
launchd_labels: ["com.apple.dasd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dasd

Decides when macOS background jobs, such as automatic backups and maintenance, run, based on heat, power and device activity.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/dasd)

## Why is dasd using so much CPU?

- Startup and login. One test on macOS 26.5.2 logged at least 701 different activities submitted in about 72 seconds. ([eclecticlight.co](https://eclecticlight.co/2026/07/20/how-das-starts-up-and-loads-700-background-activities/), reported)
- On macOS 27, an App Store task for Apple Arcade reportedly repeats many times per second, so appstoreagent and dasd use a lot of CPU. Apple has not confirmed the cause. ([dev.to](https://dev.to/theglitchfixer/macbook-overheating-overnight-what-some-users-report-on-macos-27-5dd4), reported)
- On macOS 27.0.1, one writer had constant high CPU use for days, even after a restart. He suspected the PowerLog background processing database. ([osxdaily.com](https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/), reported)
- Very high memory use on macOS 27 betas. One user with a 16 GB Mac reported more than 40 GB of RAM and swap in use. ([deepakness.com](https://deepakness.com/raw/macos-27-dasd-issues/), reported)

**Normal or not?** It should not use many resources for long. If it does, look for another busy process, as a task it manages may be the cause; on macOS 27, check appstoreagent first.

## What you can do

- If scheduled jobs such as automatic backups stop, restart the Mac to rebuild the activity list. Do not kill the process instead. **Risk:** Unsaved work can be lost. The source's author says killing the scheduler usually makes matters worse. A restart did not cure one writer's macOS 27 CPU problem. ([eclecticlight.co](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/), reported)
- To see why a job is held back, filter the log for the subsystems com.apple.duetactivityscheduler and com.apple.xpc.activity. MNP means must not proceed. CP means can proceed. **Risk:** None to the system; only reads the log. ([eclecticlight.co](https://eclecticlight.co/2025/01/29/watch-your-background-background-activities-with-das-cts/), reported)
- If appstoreagent is also busy on macOS 27, users set ArcadePayoutResetDate in com.apple.appstored to seven days ahead with defaults write, then run killall appstoreagent. **Risk:** Changes an undocumented App Store preference. The loop may return. To undo it, delete the key with defaults delete and restart appstoreagent. ([dev.to](https://dev.to/theglitchfixer/macbook-overheating-overnight-what-some-users-report-on-macos-27-5dd4), reported)
- If dasd alone stays busy on macOS 27 after restarts, one writer backed up and deleted the three CurrentBackgroundProcessingDB.BGSQL files in the PowerLog folder, then restarted at once. **Risk:** Deletes in-use system files with root rights; a mistyped path can remove the wrong file. Make a full backup first. Not an Apple fix. ([osxdaily.com](https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/), reported)

## Is dasd a virus?

The genuine dasd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.dasd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dasd`.

## Can I disable dasd?

- On macOS Sierra, a CTS bug made Time Machine backups irregular or stopped them. ([eclecticlight.co](https://eclecticlight.co/2020/10/17/what-happens-when-background-scheduling-fails/), reported)
- XProtect Remediator scans may be held back for long periods in unsuitable conditions. ([eclecticlight.co](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/), reported)
- Apps using NSBackgroundActivityScheduler would probably not get deferred work started. (inferred)

**Our test.** With the group removed, macOS updates did not install on 26.6.2. Restoring mobileassetd and softwareupdated did not help. Restoring dasd as well did. One run of each.

## What does dasd do?

An Apple engineer calls it the Duet Activity Scheduler Daemon, or DAS; it often rescores submitted activities and logs whether each can proceed. Centralized Task Scheduling (CTS) then starts approved ones, and apps can submit work through Apple's NSBackgroundActivityScheduler API.

**Starts.** Kept running by launchd.

**Connected with.** Time Machine automatic backups, XProtect Remediator scans, Photos and Spotlight maintenance, Background tasks scheduled by apps.

**History.** It reportedly first appeared in OS X 10.10 Yosemite. A macOS 10.12 Sierra bug broke scheduling after several days of running; High Sierra fixed it. Users reported high CPU and memory use with macOS 27 in 2026.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.2 MB |
| CPU time, idle desktop | 0.6 s in 30 minutes, 7.09 s in the first hour after startup |
| Wakeups, idle desktop | 331 in 30 minutes |
| Memory, login screen | 4.1 to 4.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: calendars, `kTCCServiceExposureNotification`, photos.
- **Entitlements:** 103, among them private user data (1), protected system storage (2), credentials and keys (1), kernel and hardware (6), Network and iCloud (6). They show what it may do, not what it does.
- **Mach services:** `com.apple.duetactivityscheduler`.

<details><summary>All 103 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.storage.coreduet_knowledge_store`
- `com.apple.rootless.storage.proactivepredictions`

**Credentials and keys**

- `com.apple.keystore.info`

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`
- `com.apple.private.kernel.get-task-allow`
- `com.apple.private.kernel.global-proc-info`
- `com.apple.private.kernel.read-write-trial-experiment-factors`
- `com.apple.private.kernel.selective-forced-idle`
- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.networkrelay.deviceMonitor`
- `com.apple.networkrelay.devices.read`
- `com.apple.networkrelay.retryConnections`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`
- `com.apple.symptoms.NetworkOfInterest`

**Other**

- `application-identifier`
- `com.apple.CommCenter.fine-grained`
- `com.apple.CoreRoutine.LocationOfInterest`
- `com.apple.CoreRoutine.Prediction`
- `com.apple.MobileInternetSharing.allow`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.PerfPowerServices.data-read`
- `com.apple.PerfPowerServices.data-read-xpc`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.batteryintelligenced.thermalprediction-read`
- `com.apple.bulletinboard.dataprovider`
- `com.apple.companionappd.connect.allow`
- `com.apple.computesafeguards.managing.allow`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.coremedia.cameraviewfinder`
- `com.apple.coretelephony.SubscriberInfo.allow`
- `com.apple.das.bgassertions`
- `com.apple.das.extension-discovery`
- `com.apple.dasd.DASDelegateService.allow`
- `com.apple.diagnosticpipeline.request`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.frontboard.launchapplications`
- `com.apple.gizmoappd.appmanager.allow`
- `com.apple.griddata.allow`
- `com.apple.locationd.activity`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.multitasking.systemappassertions`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.osintelligence.charging`
- `com.apple.powerd.lowpowermode.allow`
- `com.apple.powerui.smartcharging`
- `com.apple.private.CacheDelete`
- `com.apple.private.activityprogress.ui.show`
- `com.apple.private.application-service-browse`
- `com.apple.private.assetsd.xpcstore_restricted.access`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.private.biome.read-only`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.sync`
- `com.apple.private.coreservicesuiagent.allowedtouseCSUIFromOutsideSession`
- `com.apple.private.exposure-notification`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.launchservices.allowedtolaunchinothersessions`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.memorystatus`
- `com.apple.private.memorystatus.receive-freeze-kev`
- `com.apple.private.powersource-read`
- `com.apple.private.systemstats.analysis-client`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.write-kr-experiment-factors`
- `com.apple.private.xpc.allowed-get-service-name`
- `com.apple.purplebuddy.budd.access`
- `com.apple.runningboard.launchprocess`
- `com.apple.runningboard.process-state`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.exception.carrier-bundle.read`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.ts.NWSystemPathMonitor`
- `com.apple.security.ts.ipc-posix-shm`
- `com.apple.security.ts.mobile-keybag-access`
- `com.apple.security.ts.nano-preference.read-only`
- `com.apple.security.ts.power-assertions`
- `com.apple.security.ts.springboard-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.security.ts.xpc-service-name`
- `com.apple.springboard.monitorAppSwitcherUserQuit`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.symptom_analytics.query`
- `com.apple.symptom_analytics.refresh`
- `com.apple.symptom_diagnostics.report`
- `com.apple.systemapp.allowsShutdown`
- `com.apple.tailspin.dump-output`
- `com.apple.trial.client`
- `platform-application`
- `seatbelt-profiles`
- `vm-pressure-level`

</details>

## Files

- `/private/var/db/powerlog/Library/PerfPowerTelemetry/BackgroundProcessing/CurrentBackgroundProcessingDB.BGSQL`: PowerLog background processing database. One writer linked it to high dasd CPU use on macOS 27; dasd's ownership is not confirmed. ([source](https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/))

## launchd jobs

- `com.apple.dasd` (daemon): `/System/Library/LaunchDaemons/com.apple.dasd-OSX.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Fix background activities that don't run](https://eclecticlight.co/2026/07/16/fix-background-activities-that-dont-run/) (The Eclectic Light Company, 2026-07-16): Helps you tell launchd jobs from DAS jobs and find why one did not run.
2. [Fix dasd Using 100% CPU on MacOS 27](https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/) (OS X Daily, 2026-10-26): Full steps and backup commands for the PowerLog workaround, plus what did not help.
3. [How DAS starts up and loads 700 background activities](https://eclecticlight.co/2026/07/20/how-das-starts-up-and-loads-700-background-activities/) (The Eclectic Light Company, 2026-07-20): Follows startup in the log, with timings and a held-back Time Machine backup.
4. [High CPU usage due to processes "appstoreagent" and "dasd" exactly between midnight and 9 am](https://forums.macrumors.com/threads/high-cpu-usage-due-to-processes-appstoreagent-and-dasd-exactly-between-midnight-and-9-am.2490572/) (MacRumors Forums, 2026-09-27): User thread on the overnight macOS 27 CPU problem.
5. [anyone else experiencing dasd memory leak on beta 2](https://forums.macrumors.com/threads/anyone-else-experiencing-dasd-memory-leak-on-beta-2.2484579/) (MacRumors Forums, 2026): Several users compare very high memory use on macOS 27 betas.

## What is missing

A supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about dasd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dasd%3A%20&process=dasd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dasd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
