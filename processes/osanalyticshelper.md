---
name: "osanalyticshelper"
summary: "Writes crash, memory and other diagnostic logs to disk, and supports reporting analytics and diagnostics to Apple."
summary_basis: documented
path: "/System/Library/CoreServices/osanalyticshelper"
kind: daemon
launchd_labels: ["com.apple.osanalytics.osanalyticshelper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# osanalyticshelper

Writes crash, memory and other diagnostic logs to disk, and supports reporting analytics and diagnostics to Apple.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Crash reports in Console, Mac Analytics sharing (Analytics & Improvements), JetsamEvent memory reports |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about osanalyticshelper](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22osanalyticshelper%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=osanalyticshelper%3A%20&process=osanalyticshelper) |

## What it does

It is a launchd daemon that runs as root in a sandbox. Security researchers report that it creates the crash log file for both system and user processes.

**History.** Its man page is dated March 9, 2017. In November 2025, researchers wrote that Apple had put its log-writing service behind a private entitlement to help fix CVE-2025-24277.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.osanalyticshelper"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/osanalyticshelper`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.1 s in the first hour after startup |
| Wakeups, idle desktop | 1 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.osanalytics.osanalyticshelper`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it was still loaded after a restart. [Tested with 80 others](../METHOD.md).

- Crash reports would probably not be written to disk, leaving less evidence of a crash's cause. ([inferred](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This stops sending analytics to Apple. Apple does not say that it stops reports from being written on the Mac.

## Why it gets busy

- An app or system process crashes, and ReportCrash calls this process to write the report. ([reported](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))
- The kernel ends a process over memory use (a jetsam event). The log then shows this process trying to write a jetsam report. ([reported](https://eclecticlight.co/2020/08/06/catalina-10-15-6-is-prone-to-kernel-panics-from-a-memory-leak/))

**Normal or not?** Activity right after a crash or a jetsam event matches its reported job. If it is active repeatedly, the newest files in the DiagnosticReports folders name the failing process.

## What you can do

- Open /Library/Logs/DiagnosticReports and ~/Library/Logs/DiagnosticReports and sort by date. If one app or process keeps appearing, update or repair it, because its crashes probably trigger the reports. **Risk:** Reading changes nothing. Keep the reports as evidence if you plan to contact the developer or Apple. ([inferred](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))

## What it can reach

- **Entitlements:** 54, among them protected system storage (1), credentials and keys (1), kernel and hardware (3), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.corereporting.report-services`, `com.apple.osanalytics.diagnosticmonitor`, `com.apple.osanalytics.osanalyticshelper`.
- **Network:** It has the entitlement for outgoing network connections. Its man page says Apple uses the reported diagnostics to improve its products. No source found lists the servers that it contacts itself.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.DiagnosticReports.read-write`

**Credentials and keys:** `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.kernel.get-kext-info`, `com.apple.security.iokit-user-client-class`, `com.apple.security.ts.nvram-read`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.private.ids.remoteurlconnection`, `com.apple.security.network.client`

**Other:** `application-identifier`, `com.apple.SubmitDiagInfo.tower-access`, `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.frontboard.launchapplications`, `com.apple.jobquiescence.subscribe`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.ApplePMGRUserClient.access`, `com.apple.private.ApplePMGRUserClient.get-bpr`, `com.apple.private.AppleSoCMiscUserClient.access`, `com.apple.private.AppleSoCMiscUserClient.get-bpr`, `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.CoreAnalytics.RolloverEvents.allow`, `com.apple.private.CoreAnalytics.Tasking.notify`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.home-from-system-session-persona`, `com.apple.private.imcore.imremoteurlconnection`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.osanalytics.defaults.read-all.allow`, `com.apple.private.roots-installed-read-only`, `com.apple.private.rtcreportingd`, `com.apple.private.sandbox.profile:embedded`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.private.stackshot`, `com.apple.proactive.eventtracker`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.process-info`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-groups`, `com.apple.security.ts.read-any-bundle`, `com.apple.security.ts.tmpdir`, `com.apple.softwareupdateservices.client.allowed`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.allHomeScreenApplicationBundleIdentifiers`, `com.apple.springboard.remote-alert`, `com.apple.system-task-ports.read`, `com.apple.trial.client`, `platform-application`

</details>

## Files

- `/Library/Logs/DiagnosticReports/`: System process crash reports, owned by root. ([source](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))
- `~/Library/Logs/DiagnosticReports/`: User process crash reports. A temporary file with a leading dot is created here first. ([source](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))
- `/Library/OSAnalytics/`: One of the few places its sandbox profile lets it write to, according to the researchers. ([source](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))
- `/System/Library/Sandbox/Profiles/com.apple.osanalyticshelper.sb`: Its sandbox profile, which limits its reads and writes. ([source](https://www.iru.com/blog/crashone-cve-2025-24277-macos-sandbox-escape))

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, the Mac does not automatically submit diagnostic reports to Apple. Available from macOS 10.13. Apple does not say it stops local reports. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.osanalytics.osanalyticshelper` (daemon), session: System (behind a feature flag): `/System/Library/LaunchDaemons/com.apple.osanalytics.osanalyticshelper.plist`

## Security history

- [CVE-2025-24277](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to gain root privileges. Apple names the component Crash Reporter, not this process.

## Discussion elsewhere

We found no useful discussion yet.

## Discuss osanalyticshelper

Seen it use too much CPU, or know what is missing here? [Open an issue about osanalyticshelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=osanalyticshelper%3A%20&process=osanalyticshelper) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22osanalyticshelper%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/osanalyticshelper.md)
