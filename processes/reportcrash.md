---
name: "ReportCrash"
summary: "Analyzes crashes of apps and background processes and saves a report to disk."
summary_basis: documented
path: "/System/Library/CoreServices/ReportCrash"
kind: daemon and agent
launchd_labels: ["com.apple.ReportCrash","com.apple.ReportCrash.Root"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ReportCrash

Analyzes crashes of apps and background processes and saves a report to disk.

macOS 13 to 27 · Macs and VMs · daemon and agent, runs as the logged-in user or root

[Web page with charts](https://usesour.com/docs/macos/reportcrash)

## Why is ReportCrash using so much CPU?

- An app or background process crashes. ([keith.github.io](https://keith.github.io/xcode-man-pages/ReportCrash.8.html), documented)
- A process keeps crashing and restarting, so ReportCrash keeps being started. ([developer.apple.com](https://developer.apple.com/forums/thread/806225), reported)
- The iOS 26.1 Simulator in Xcode 26.1. One user reported 60 to 160% CPU; another suspected repeated crashes of the process that loads the simulator's background image. ([developer.apple.com](https://developer.apple.com/forums/thread/806225), reported)

**Normal or not?** A short run after a crash is expected. If it keeps coming back, another process is probably crashing repeatedly; the newest reports in the DiagnosticReports folders name it.

## What you can do

- In Console, select Crash Reports and look for a process name that repeats. Update, repair or remove the software that owns it. **Risk:** Removing the software also removes its features. (inferred)
- If it started with the iOS 26.1 Simulator, quit Simulator. **Risk:** Your simulator session ends. The load can return when you open Simulator again. ([developer.apple.com](https://developer.apple.com/forums/thread/806225), reported)
- For the iOS 26.1 Simulator, try the current simulator runtime build. A commenter said a resubmitted runtime resolved the MercuryPosterExtension issue. **Risk:** May not lower the load: the report is from one person and does not mention ReportCrash. ([mjtsai.com](https://mjtsai.com/blog/2025/12/12/xcode-26-2/), reported)

## Is ReportCrash a virus?

The genuine ReportCrash is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CrashReporter"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/ReportCrash`.

## Can I disable ReportCrash?

- New crash reports are not saved, so developers lose help in diagnosing crashes. ([keith.github.io](https://keith.github.io/xcode-man-pages/ReportCrash.8.html), documented)
- The dialog that says an app quit unexpectedly and offers to reopen it or send a report to Apple may not appear. (inferred)
- Security teams lose crash reports as evidence. (inferred)

**Supported way to turn it off.** The 2007 man page gives: launchctl unload -w /System/Library/LaunchAgents/com.apple.ReportCrash.plist, and with sudo, the same for /System/Library/LaunchDaemons/com.apple.ReportCrash.Root.plist. Use load to undo. We have not confirmed the commands on current macOS.

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does ReportCrash do?

launchd runs one copy as the logged-in user for that user's apps and another as root for daemons and other privileged processes. If one process has too many saved reports, the older ones are removed to save disk space.

**Starts.** On demand.

**Connected with.** The "quit unexpectedly" dialog, Crash Reports in Console, Share Mac Analytics, Xcode and Simulator.

**History.** The man page is dated January 2007. A December 2021 Eclectic Light article says that Problem Reporter now handles the crash windows, while two ReportCrash processes, one for root and one for the user, support crash reporting.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB in 2 copies |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 46, among them private user data (1), credentials and keys (2), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.ReportCrash`, `com.apple.ReportCrash.DirectoryService`.
- **Network:** The man page says a separate process, SubmitDiagInfo, sends crash reports to Apple. We found no source describing network connections by ReportCrash itself.

<details><summary>All 46 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Credentials and keys**

- `com.apple.keystore.info`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.kernel.override-cpumon`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.SubmitDiagInfo.tower-access`
- `com.apple.developer.hardened-process`
- `com.apple.frontboard.launchapplications`
- `com.apple.lsapplicationproxy.deviceidentifierforvendor`
- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.private.ApplePMGRUserClient.access`
- `com.apple.private.ApplePMGRUserClient.get-bpr`
- `com.apple.private.AppleSoCMiscUserClient.access`
- `com.apple.private.AppleSoCMiscUserClient.get-bpr`
- `com.apple.private.CoreAnalytics.Preferences.read`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.analyticsagent.xpc.allow`
- `com.apple.private.analyticsqueryvalue`
- `com.apple.private.biome.client-identifier`
- `com.apple.private.biome.read-write`
- `com.apple.private.coreservices.canUseDeviceEncryptionService`
- `com.apple.private.crash-reporter`
- `com.apple.private.diagnostic-intelligence`
- `com.apple.private.ecosystem.unsupportedapplicationlist`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.osanalytics.defaults.allow`
- `com.apple.private.osanalytics.stability-monitor.allow`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.rtcreportingd`
- `com.apple.private.stackshot`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.xpc.launchd.allowed-complete-urgent-log-submission`
- `com.apple.proactive.eventtracker`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.system-groups`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.allHomeScreenApplicationBundleIdentifiers`
- `com.apple.springboard.remote-alert`
- `com.apple.system-task-ports.token.corpse`
- `com.apple.tailspin.config-apply`
- `com.apple.tailspin.dump-output`
- `com.apple.trial.client`
- `com.apple.trial.status.deployment-environment.allow`

</details>

## Files

- `~/Library/Logs/DiagnosticReports/`: Crash reports for the logged-in user's processes. ([source](https://keith.github.io/xcode-man-pages/ReportCrash.8.html))
- `/Library/Logs/DiagnosticReports/`: Crash reports for daemons and privileged processes, readable only by admin users. ([source](https://keith.github.io/xcode-man-pages/ReportCrash.8.html))
- `~/Library/Preferences/com.apple.CrashReporter.plist`: Crash Reporter settings. The UseUNC value selects a notification instead of the dialog, according to a 2021 article. ([source](https://eclecticlight.co/2021/12/10/how-macos-reports-crashes/))

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the Mac does not automatically submit diagnostic reports to Apple. The key's description does not say it stops ReportCrash from saving reports locally. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.ReportCrash` (agent): `/System/Library/LaunchAgents/com.apple.ReportCrash.plist`
- `com.apple.ReportCrash.Root` (daemon): `/System/Library/LaunchDaemons/com.apple.ReportCrash.Root.plist`

## Security history

- [CVE-2026-64710](https://support.apple.com/en-by/128071), fixed in macOS Sequoia 15.7.8: An app may be able to leak sensitive user information. Apple names the component Crash Reporter, not this process.

## Discussion elsewhere

1. [iOS Simulator in Xcode 26.1 makes ReportCrash process run at 60-160% of CPU](https://developer.apple.com/forums/thread/806225) (Apple Developer Forums, 2025-11): Developers describe the Simulator crash loop and give Feedback numbers.
2. [How macOS reports crashes](https://eclecticlight.co/2021/12/10/how-macos-reports-crashes/) (The Eclectic Light Company, 2021-12-10): Shows how ReportCrash and Problem Reporter fit together and how to get notifications instead of dialogs.

## What is missing

Do you know more, or did you see it misbehave? [Open an issue about ReportCrash](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ReportCrash%3A%20&process=ReportCrash) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ReportCrash%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
