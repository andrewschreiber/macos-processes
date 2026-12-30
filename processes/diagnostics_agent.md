---
name: "diagnostics_agent"
summary: "Collects and logs diagnostics and usage data in your user session, and periodically starts sending it to Apple if you agreed."
summary_basis: documented
path: "/System/Library/CoreServices/diagnostics_agent"
kind: agent
launchd_labels: ["com.apple.diagnostics_agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# diagnostics\_agent

Collects and logs diagnostics and usage data in your user session, and periodically starts sending it to Apple if you agreed.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Kept running by launchd |
| Connected with | Share Mac Analytics, Analytics & Improvements in Privacy & Security settings, Crash and usage reports sent to Apple |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about diagnostics\_agent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnostics_agent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnostics_agent%3A%20&process=diagnostics_agent) |

## What it does

Apple's man page points to SubmitDiagInfo as a related tool. The agent also registers a cache-delete service and links the CacheDelete framework, so it probably helps macOS clear old analytics files when space is low.

**History.** A 2014 write-up says a UserEventAgent did this before OS X 10.10. The man page, dated October 25, 2016, still refers to System Preferences.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.diagnostics_agent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/diagnostics_agent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably that user's usage data collection and the periodic log submission to Apple. ([inferred](https://keith.github.io/xcode-man-pages/diagnostics_agent.8.html))

**Supported way to turn it off.** System Settings \> Privacy & Security \> Analytics & Improvements \> Share Mac Analytics. This controls sharing with Apple, not whether the process runs.

## Why it gets busy

- Its periodic data collection and start of log submission. ([documented](https://keith.github.io/xcode-man-pages/diagnostics_agent.8.html))
- Logging out. A 2014 write-up says it writes its state to the log only periodically, and that logging out forces a write. ([reported](https://github.com/fix-macosx/fix-macosx/wiki/Diagnostics-&-Usage-Data))

**Normal or not?** launchd starts it at load and keeps it alive for each logged-in user, even if you do not share analytics.

## What you can do

- To stop sending reports to Apple, turn off Share Mac Analytics in System Settings \> Privacy & Security \> Analytics & Improvements. **Risk:** Apple gets no automatic crash and usage reports from this Mac. ([documented](https://support.apple.com/guide/mac-help/mh27990))

## What it can reach

- **Entitlements:** 8. They show what it may do, not what it does.
- **Mach services:** `com.apple.osanalytics.user.cachedelete`.
- **Network:** The man page says nothing is sent to Apple unless the user opted in. No source found names the servers.

<details><summary>All entitlements</summary>

**Other:** `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.accounts.allaccounts`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.osanalytics.defaults.allow`, `com.apple.private.osanalytics.stability-monitor.allow`, `com.apple.private.rtcreportingd`, `com.apple.proactive.eventtracker`, `com.apple.trial.client`

</details>

## Management profile keys

- `allowDiagnosticSubmission (com.apple.applicationaccess)`: False stops the device from automatically sending diagnostic reports to Apple. Requires macOS 10.13 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.diagnostics_agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.diagnostics_agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Diagnostics & Usage Data](https://github.com/fix-macosx/fix-macosx/wiki/Diagnostics-&-Usage-Data) (GitHub, fix-macosx wiki, 2014-12-30): Shows which app usage fields the agent logged in OS X 10.10, with sample messages. Old, but detailed.

## Not known yet

- Result of removing it
- Its files on disk

## Discuss diagnostics\_agent

Seen it use too much CPU, or know what is missing here? [Open an issue about diagnostics\_agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=diagnostics_agent%3A%20&process=diagnostics_agent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22diagnostics_agent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diagnostics_agent.md)
