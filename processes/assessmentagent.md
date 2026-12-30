---
name: "assessmentagent"
summary: "Coordinates Assessment Mode, the locked-down state that testing apps use on a Mac during an exam."
summary_basis: documented
path: "/usr/libexec/assessmentagent"
kind: agent
launchd_labels: ["com.apple.assessmentagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# assessmentagent

Coordinates Assessment Mode, the locked-down state that testing apps use on a Mac during an exam.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Assessment Mode, Secure exam and testing apps, Automatic Assessment Configuration framework |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about assessmentagent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assessmentagent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assessmentagent%3A%20&process=assessmentagent) |

## What it does

This launchd agent is kept alive for the logged-in user, so its presence alone does not mean that a test is running. Apps start sessions through Apple's Automatic Assessment Configuration framework, and the agent's entitlements cover screen capture, Siri suppression and media commands, probably for the features that the mode restricts.

**History.** Its man page is dated December 6, 2019. Apple lists assessment mode for Mac as supported in macOS Catalina 10.15.4 or later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.assessmentagent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/assessmentagent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Testing apps can fail to start a session, as in a developer's log where the connection to com.apple.assessmentagent failed. ([reported](https://developer.apple.com/forums/thread/710949))

## Why it gets busy

- Probably when an assessment session starts or ends, because system features are then turned off or restored. ([inferred](https://developer.apple.com/documentation/automaticassessmentconfiguration/aeassessmentsession.md))

**Normal or not?** During a session, Apple lists the Dock, Mission Control, notifications, screenshots, screen sharing, Siri and Dictation among the disabled features. On macOS 27, a testing app can keep the menu bar available.

## What you can do

- For app developers: if a session fails with error 4097 naming com.apple.assessmentagent, check the app's capabilities. One developer had only EDU Assessment Mode and fixed the error by adding others. **Risk:** The needed capabilities appear only in a screenshot in the thread. An app whose entitlements do not match its provisioning profile will not start. ([reported](https://developer.apple.com/forums/thread/710949))
- If a testing app cannot start its session, check whether another app has one open and end it there. The system allows only one active session at a time. **Risk:** Ends the protection of any test still in progress there. ([documented](https://developer.apple.com/documentation/automaticassessmentconfiguration/aeassessmentsession.md))

## What it can reach

- **Privacy:** Apple lets it use without asking you: accessibility control, screen recording.
- **Entitlements:** 18, among them private user data (1), protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.assessmentagent`, `com.apple.assessmentagent.activeRestrictionUUIDFetching`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.universalaccess`

**Network and iCloud:** `com.apple.private.networkserviceproxy`

**Other:** `com.apple.assessmentmode.uiservice`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.mediaremote.restrict-command-clients`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.device-configuration.provider.allowed-provider-ids`, `com.apple.private.managedclient.configurationprofiles`, `com.apple.private.managedclient.configurationprofiles.installsource`, `com.apple.private.nehelper.privileged`, `com.apple.private.screencapture`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.siri.suppressInvocation`, `com.apple.private.skylight.assessment-agent`, `com.apple.temporary-exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.assessmentagent` (agent): `/System/Library/LaunchAgents/com.apple.assessmentagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WWDC 2026 session 230, on Automatic Assessment Configuration for macOS](https://developer.apple.com/videos/play/wwdc2026/230) (Apple Developer, 2026): Covers macOS 27 options such as precondition checks, menu bar filtering and app launch limits. It does not name the process.
2. [Error Domain=NSCocoaErrorDomain Code=4097 "connection to service named com.apple.assessmentagent"](https://developer.apple.com/forums/thread/710949) (Apple Developer Forums, 2022): Full error log from a failed session on macOS 12.4, with the developer's own accepted fix.
3. [Set up iPad and Mac to give tests and assessments](https://support.apple.com/en-az/101976) (Apple Support, 2026-07-09): Apple's full list of disabled Mac features. It does not name the process.
4. [AEAssessmentSession](https://developer.apple.com/documentation/automaticassessmentconfiguration/aeassessmentsession.md) (Apple Developer Documentation): Explains how an app begins and ends a session and handles interruptions, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to
- Its files on disk

## Discuss assessmentagent

Seen it use too much CPU, or know what is missing here? [Open an issue about assessmentagent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=assessmentagent%3A%20&process=assessmentagent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22assessmentagent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/assessmentagent.md)
