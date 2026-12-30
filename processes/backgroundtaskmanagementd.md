---
name: "backgroundtaskmanagementd"
summary: "Tracks login items and background tasks, and applies the policy that decides whether each may run."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Resources/backgroundtaskmanagementd"
kind: daemon
launchd_labels: ["com.apple.backgroundtaskmanagementd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# backgroundtaskmanagementd

Tracks login items and background tasks, and applies the policy that decides whether each may run.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/backgroundtaskmanagementd)

## Why is backgroundtaskmanagementd using so much CPU?

- After an upgrade to macOS 26.4, one user saw very high CPU use, with a new spike at each attempt to remove a login item. ([forums.macrumors.com](https://forums.macrumors.com/threads/problem-with-background-tasks-login-items-after-upgrade-to-macos-26-4.2480630/), reported, not rechecked)
- On an affected Mac, an admin at the login screen saw a log showing that the system ended the daemon for passing its memory limit. ([community.jamf.com](https://community.jamf.com/general-discussions-2/intermittent-login-issues-on-macos-15-1-1-34786/index3.html), reported)
- A large database on Macs with many local users. Admins report that entries repeat for each user, so shared and lab Macs fill it quickly. ([community.jamf.com](https://community.jamf.com/general-discussions-2/intermittent-login-issues-on-macos-15-1-1-34786/index4.html), reported)

**Normal or not?** This launchd daemon runs as root and is expected in a process list. Reported signs of trouble are a frozen login screen, or CPU spikes at each login item change.

## What you can do

- Run sfltool dumpbtm in Terminal and save the output, which lists login and background item status, including loaded management payload UUIDs. **Risk:** Read-only, but the output may show which software is installed, so check it before sharing. ([support.apple.com](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web), documented)
- Run sfltool resetbtm in Terminal to reset login and background item data, then restart the Mac. **Risk:** Resets all items, not just one. Save a dump first, because you may need to add items again. ([support.apple.com](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web), documented)
- If logins hang on a shared Mac, admins report that deleting the BackgroundItems .btm files from Recovery, or at boot before anyone logs in, restores login. **Risk:** Not an Apple procedure. Discards saved items and approvals. The problem can return, and files deleted while a user is logged in may be written back. ([community.jamf.com](https://community.jamf.com/general-discussions-2/intermittent-login-issues-on-macos-15-1-1-34786/index3.html), reported)

## Is backgroundtaskmanagementd a virus?

The genuine backgroundtaskmanagementd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.backgroundtaskmanagementd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Resources/backgroundtaskmanagementd`.

## Can I disable backgroundtaskmanagementd?

- Login can stall. Admins link failures of this daemon to a login screen that freezes, then shows a spinning beachball. ([community.jamf.com](https://community.jamf.com/general-discussions-2/intermittent-login-issues-on-macos-15-1-1-34786/index3.html), reported)
- Apps set to open at login may not start, as one user reported along with high CPU use on macOS 26.4. ([forums.macrumors.com](https://forums.macrumors.com/threads/problem-with-background-tasks-login-items-after-upgrade-to-macos-26-4.2480630/), reported, not rechecked)
- Security tools would probably stop getting Endpoint Security events about added launch items, which this daemon is entitled to submit. (inferred)

**Supported way to turn it off.** System Settings \> General \> Login Items & Extensions controls individual items. No supported switch for the whole system was found.

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does backgroundtaskmanagementd do?

It also covers items installed with the ServiceManagement framework or by managed device profiles. A separate per-user agent, BackgroundTaskManagementAgent, handles the notifications that users see.

**Starts.** On demand.

**Connected with.** System Settings \> General \> Login Items & Extensions, Background Items Added notifications, Apps that open at login, Launch agents and launch daemons installed by apps, Managed Login Items profiles (MDM).

**History.** The man page is dated December 14, 2021. SMAppService and the Managed Login Items payload need macOS 13 or later. macOS 14 added a declarative status report for background tasks. From macOS 26, users may be prompted when background tasks stay active after they quit the app.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 9, among them private user data (1), protected system storage (1), security controls (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.backgroundtaskmanagement`, `com.apple.backgroundtaskmanagement.registrar`, `com.apple.backgroundtaskmanagement.responses`, `com.apple.backgroundtaskmanagement.sfl`.

<details><summary>All 9 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.backgroundtaskmanagement`

**Security controls**

- `com.apple.private.endpoint-security.submit.btm`

**Other**

- `com.apple.private.backgroundtaskmanagement.notifications`
- `com.apple.private.sharedfilelist.AllowRestrictedItemPropertyUpdates`
- `com.apple.private.xpc.launchd.job-manager`
- `com.apple.private.xpc.launchd.job-manager-remove-any`
- `com.apple.private.xpc.protected-services`
- `com.apple.private.xpc.smappservice.update`

</details>

## Files

- `/var/db/com.apple.backgroundtaskmanagement/BackgroundItems-v*.btm`: The item database, a serialized binary property list, shown as BackgroundItems-v8.btm in the 2023 slides. ([source](https://speakerdeck.com/patrickwardle/demystifying-and-bypassing-macoss-background-task-management))
- `/var/db/backgroundtaskmanagement`: The data location in the man page. Reports from real Macs show the com.apple.backgroundtaskmanagement folder instead.
- `/System/Library/PrivateFrameworks/BackgroundTaskManagement.framework/Versions/A/Resources/attributions.plist`: Apple's map of common helper apps and executables to their parent apps. ([source](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web))
- `/System/Library/LaunchDaemons/com.apple.backgroundtaskmanagementd.plist`: The daemon's launchd job, as listed in the man page.

## Management profile keys

- `com.apple.servicemanagement: Rules`: Automatically enables and allows items that match a rule. Needs macOS 13 or later and user-approved MDM. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/servicemanagementmanagedloginitems.md))
- `com.apple.servicemanagement: Rules > RuleType`: Sets the match type: BundleIdentifier, BundleIdentifierPrefix, Label, LabelPrefix or TeamIdentifier. ([source](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web))
- `com.apple.servicemanagement: Rules > RuleValue`: The value to match, such as a bundle ID, launchd label or developer team ID. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/servicemanagementmanagedloginitems.md))

## launchd jobs

- `com.apple.backgroundtaskmanagementd` (daemon): `/System/Library/LaunchDaemons/com.apple.backgroundtaskmanagementd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Intermittent login issues on macOS 15.1.1](https://community.jamf.com/general-discussions-2/intermittent-login-issues-on-macos-15-1-1-34786/index3.html) (Jamf Nation Community, 2025-09-26): Admins trace frozen logins to this daemon and its database, with logs and a workaround several confirm.
2. [Manage login items and background tasks on Mac](https://support.apple.com/guide/deployment/manage-login-items-background-tasks-mac-depdca572563/web) (Apple Platform Deployment, 2025-12-17): Apple's guide to managed login and background items, with rule types, sfltool commands and log filters.
3. [Demystifying (& Bypassing) macOS's Background Task Management](https://speakerdeck.com/patrickwardle/demystifying-and-bypassing-macoss-background-task-management) (Speaker Deck, 2023-08-11): Patrick Wardle's research on the daemon, agent, database and Endpoint Security events, including weaknesses found in 2023.
4. [SMAppService: How to recover from broken LaunchDaemon registration in Login Items](https://developer.apple.com/forums/thread/707482) (Apple Developer Forums, 2022-06): An Apple engineer explains why entries outlast a removed app and which logs to collect.
5. [Manage Login and Background Items](https://eclecticlight.co/2025/12/03/manage-login-and-background-items/) (The Eclectic Light Company, 2025-12-03): How to read a database dump and what a reset removes.

## What is missing

What it connects to.

Do you know more, or did you see it misbehave? [Open an issue about backgroundtaskmanagementd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=backgroundtaskmanagementd%3A%20&process=backgroundtaskmanagementd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22backgroundtaskmanagementd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
