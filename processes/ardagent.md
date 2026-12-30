---
name: "ARDAgent"
summary: "Runs Remote Management, so an administrator using Apple Remote Desktop can observe, control, manage and report on the Mac."
summary_basis: documented
path: "/System/Library/CoreServices/RemoteManagement/ARDAgent.app/Contents/MacOS/ARDAgent"
kind: agent
launchd_labels: ["com.apple.RemoteDesktop.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["26"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ARDAgent

Runs Remote Management, so an administrator using Apple Remote Desktop can observe, control, manage and report on the Mac.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | Remote Management (System Settings \> General \> Sharing), Apple Remote Desktop, Remote Desktop reports |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 26) |
| Discuss | [GitHub issues about ARDAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ARDAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ARDAgent%3A%20&process=ARDAgent) |

## What it does

It ships with macOS, while the administrator app is a separate App Store product; launchd starts the agent for the logged-in user and keeps it alive. Its app bundle holds kickstart, Apple's command-line tool for configuring Remote Management, which device management services can also turn on with Apple's EnableRemoteDesktop command.

**History.** In 2008, a flaw let local users run commands with elevated privileges through ARDAgent; Apple fixed it in Security Update 2008-005. Since macOS 12.1, kickstart can no longer enable Screen Sharing.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.RemoteDesktopAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RemoteManagement/ARDAgent.app/Contents/MacOS/ARDAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Administrators probably cannot observe, control or send tasks to this Mac. (inferred)
- Reports probably get no new data from this Mac. (inferred)

**Supported way to turn it off.** System Settings \> General \> Sharing \> Remote Management

## Why it gets busy

- Remote Desktop collects report data, by default daily at 12:00 a.m. Apple says client CPU impact is low and system data uses the most bandwidth. ([documented](https://support.apple.com/guide/remote-desktop/apd36ca108c/mac))
- Memory use keeps growing. Users have reported this for years, from several GB to tens of GB; no cause confirmed by Apple was found. ([reported](https://forums.macrumors.com/threads/ard-agent-leaks-memory.2223720/), not rechecked)

## What you can do

- Restart the agent and its helper: sudo /System/Library/CoreServices/RemoteManagement/ARDAgent.app/Contents/Resources/kickstart -restart -agent **Risk:** Probably interrupts Remote Desktop tasks in progress; Apple's article describes no side effects. ([documented](https://support.apple.com/kb/HT201710))
- If nobody manages this Mac with Apple Remote Desktop, review System Settings \> General \> Sharing \> Remote Management. **Risk:** Turning it off probably ends Apple Remote Desktop access. On a managed Mac, ask IT first. ([documented](https://support.apple.com/guide/mac-help/mh11851/))
- To turn it off from the command line, run kickstart with sudo and -deactivate -configure -access -off. **Risk:** Removes access privileges for all users. Do not run it on a Mac you can only reach remotely; you may lose access. ([documented](https://support.apple.com/kb/HT201710))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 11, among them private user data (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.RemoteDesktop.agent`.
- **Network:** Apple lists TCP and UDP port 3283 for Apple Remote Desktop, and port 5900 for it and Screen Sharing, not for this process alone.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.private.iokit.assertonlidclose`

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.diskmanagement.set-boot-device`, `com.apple.private.logind.spi`, `com.apple.private.opendirectory.GetAuthenticationData`, `com.apple.private.screensharing.screenControl`, `com.apple.private.screensharing.xpcaccepted`, `com.apple.screensharing.MessagesAgent`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## Files

- `/Library/Application Support/Apple/Remote Desktop/RemoteManagement.launchd`: Contains "enabled" after kickstart turns on remote management (Mandiant, 2019). ([source](https://cloud.google.com/blog/topics/threat-intelligence/leveraging-apple-remote-desktop-for-good-and-evil/))
- `/private/var/db/RemoteManagement/caches/`: Client report data: app usage, user logins, system information and a file system index (Mandiant, 2019). ([source](https://cloud.google.com/blog/topics/threat-intelligence/leveraging-apple-remote-desktop-for-good-and-evil/))

## launchd jobs

- `com.apple.RemoteDesktop.agent` (agent), session: Aqua, LoginWindow: `/System/Library/LaunchAgents/com.apple.RemoteDesktop.plist`

## Security history

- [CVE-2026-39874](https://support.apple.com/128067), fixed in macOS Tahoe 26.6: A malicious app may be able to gain root privileges. Apple names the component only, so it is not confirmed that the flaw was in ARDAgent itself. Apple names the component Remote Management, not this process.
- [CVE-2008-2830](https://support.apple.com/HT2647), fixed in Security Update 2008-005 for Mac OS X 10.4.11 and 10.5.4: A local user may execute commands with elevated privileges. Apple says the update addresses the reported ARDAgent issue.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple Support article HT201710: kickstart commands for Apple Remote Desktop](https://support.apple.com/kb/HT201710) (support.apple.com): Apple's sample commands to activate, configure, restart and deactivate the agent.
2. [Enable remote management for Remote Desktop](https://support.apple.com/guide/remote-desktop/apd8b1c65bd/mac) (support.apple.com): Limits of kickstart in macOS 10.14 and 12.1 or later.
3. [ARD Agent leaks memory](https://forums.macrumors.com/threads/ard-agent-leaks-memory.2223720/) (forums.macrumors.com): Users describe memory growth on several macOS versions and compare scheduled restarts as a workaround.
4. [Leveraging Apple Remote Desktop for Good and Evil](https://cloud.google.com/blog/topics/threat-intelligence/leveraging-apple-remote-desktop-for-good-and-evil/) (cloud.google.com, 2019-10-09): For defenders: how attackers used Remote Desktop, and the forensic files it leaves on clients and administrator Macs.
5. [Enable Remote Desktop](https://developer.apple.com/documentation/devicemanagement/enable-remote-desktop-command.md) (developer.apple.com): For IT admins: the device management command, its requirements and an example request.

## Not known yet

- Result of removing it
- How to tell normal work from a problem

## Discuss ARDAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ARDAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ARDAgent%3A%20&process=ARDAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ARDAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/ardagent.md)
