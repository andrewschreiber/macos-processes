---
name: "SubmitDiagInfo"
summary: "Sends crash reports and other diagnostic and usage data to Apple if the user has opted in, and deletes old data."
summary_basis: documented
path: "/System/Library/CoreServices/SubmitDiagInfo"
kind: daemon
launchd_labels: ["com.apple.SubmitDiagInfo"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SubmitDiagInfo

Sends crash reports and other diagnostic and usage data to Apple if the user has opted in, and deletes old data.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Share Mac Analytics, Analytics & Improvements settings, Crash report dialogs, Mac Analytics Data in Console |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SubmitDiagInfo](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SubmitDiagInfo%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SubmitDiagInfo%3A%20&process=SubmitDiagInfo) |

## What it does

This launchd daemon runs as root, periodically according to its man page, and submits some system diagnostic data only while an admin user is logged in. Data can include app crashes, freezes, kernel panics, system events such as wake results, and usage information.

**History.** The man page is dated 2007, and users described connections to radarsubmissions.apple.com in 2011. In December 2026 a developer reported connection attempts on macOS 27.2.1 with analytics sharing off, which he did not see on Sequoia and believes is a bug.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SubmitDiagInfo"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/SubmitDiagInfo`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.6 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.16 s in the first hour after startup |
| Wakeups, idle desktop | 53 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.SubmitDiagInfo`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Diagnostic and usage reports would probably not reach Apple. (inferred)
- Diagnostic data older than one month would probably not be cleaned up. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics

## Why it gets busy

- Mac analytics sharing is on and recent diagnostic data has not been sent yet. ([documented](https://leancrew.com/all-this/man/man8/SubmitDiagInfo.html))
- It removes unneeded diagnostic and usage data more than one month old. ([documented](https://leancrew.com/all-this/man/man8/SubmitDiagInfo.html))
- An app crashes and the user chooses to send the report to Apple. ([reported](https://lapcatsoftware.com/articles/2026/12/3.html))
- On macOS 27.2.1, one developer saw repeated connection attempts with all analytics settings off, one just after wake from sleep. ([reported](https://lapcatsoftware.com/articles/2026/12/3.html))

**Normal or not?** Apple says Console messages with SubmitDiagInfo in the Process column show when analytics information was sent. A connection attempt or running process alone does not prove an upload.

## What you can do

- Turn off Share Mac Analytics in System Settings \> Privacy & Security \> Analytics & Improvements. **Risk:** Apple gets no automatic reports from this Mac. One developer still saw connection attempts on macOS 27.2.1. ([documented](https://support.apple.com/guide/mac-help/mh27990))
- In Console, select Mac Analytics Data and look for SubmitDiagInfo in the Process column to see when data was sent. **Risk:** None, this only reads logs. Data is listed even if automatic sending is off. ([documented](https://support.apple.com/guide/mac-help/mh27990))
- If it still tries to connect with sharing off, deny it access to radarsubmissions.apple.com in an outbound firewall such as Little Snitch. **Risk:** Crash reports you send by hand will probably not reach Apple either. ([reported](https://best-mac-tips.com/2011/06/30/stop-apple-submitdiaginfo-radar-submissions/))

## What it can reach

- **Entitlements:** 7, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.OSASubmission.client`, `com.apple.OSASyncProxy.client`.
- **Network:** Users report connections to radarsubmissions.apple.com on TCP port 443 to send diagnostic reports.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.CoreAnalytics`

**Other:** `com.apple.ReportCrash.antenna-access`, `com.apple.awdd.manager-access`, `com.apple.private.CoreAnalytics.Tasking.notify`, `com.apple.private.accounts.allaccounts`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.rtcreportingd`

</details>

## Files

- `/Library/Application Support/CrashReporter/DiagnosticMessagesHistory.plist`: Holds the analytics sharing choice and timestamps of the last submission attempt and last success, but not what caused a submission. ([source](https://github.com/00xmorty/analyticsproof))
- `/Library/Logs/DiagnosticReports`: System-level crash reports. ([source](https://github.com/00xmorty/analyticsproof))
- `~/Library/Logs/DiagnosticReports`: Current user's crash reports. ([source](https://github.com/00xmorty/analyticsproof))

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: If false, diagnostic reports are not automatically submitted to Apple. Requires macOS 10.13 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.SubmitDiagInfo` (daemon): `/System/Library/LaunchDaemons/com.apple.SubmitDiagInfo.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Golden Gate appears to send analytics despite Share Mac Analytics disabled](https://lapcatsoftware.com/articles/2026/12/3.html) (lapcatsoftware.com, 2026-12-09): Original report with Little Snitch logs and a Sequoia comparison; the author did not analyze the data.
2. [analyticsproof: read-only audit of diagnostics submissions while Share Mac Analytics is off](https://github.com/00xmorty/analyticsproof) (github.com): Explains why the submission timestamps on disk do not prove an automatic upload.
3. [Share analytics information from your Mac with Apple](https://support.apple.com/guide/mac-help/mh27990) (support.apple.com): Apple's steps for changing the setting and viewing the data in Console.
4. [macOS 27.2.1: Diagnoseprozess versucht trotz deaktivierter Freigabe Apple zu erreichen](https://borncity.com/news/macos-27-2-1-diagnoseprozess-versucht-trotz-deaktivierter-freigabe-apple-zu-erreichen) (borncity.com, 2026-12-11): German summary of the 27.2.1 report that clearly states what is not proven.
5. [Stop Apple SubmitDiagInfo Radar Submissions](https://best-mac-tips.com/2011/06/30/stop-apple-submitdiaginfo-radar-submissions/) (best-mac-tips.com, 2011-06-30): Shows similar complaints about the opt-out setting going back to OS X Lion.

## Discuss SubmitDiagInfo

Seen it use too much CPU, or know what is missing here? [Open an issue about SubmitDiagInfo](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SubmitDiagInfo%3A%20&process=SubmitDiagInfo) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SubmitDiagInfo%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/submitdiaginfo.md)
