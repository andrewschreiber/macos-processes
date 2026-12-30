---
name: "Dock"
summary: "Provides the bar of app, folder and window icons, hosts Mission Control and takes part in switching between Spaces."
summary_basis: reported
path: "/System/Library/CoreServices/Dock.app/Contents/MacOS/Dock"
kind: agent
launchd_labels: ["com.apple.Dock.agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# Dock

Provides the bar of app, folder and window icons, hosts Mission Control and takes part in switching between Spaces.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | Restarted under conditions |
| Connected with | The Dock, Mission Control, Spaces (multiple desktops), System Settings \> Desktop & Dock |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about Dock](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Dock%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Dock%3A%20&process=Dock) |

## What it does

Apple's man page says users should not run it manually; launchd starts it as the logged-in user and restarts it after it quits. Its job also registers services named for full screen, the desktop picture, downloads, Launchpad and Sidecar, so its work probably goes well beyond the icon bar, and its entitlements include private access to the window system, wallpaper and screen capture.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dock"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Dock.app/Contents/MacOS/Dock`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 39 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.48 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Dock is unavailable. (documented)
- Mission Control is unavailable. ([reported](https://osxdaily.com/2011/11/23/restart-mission-control-in-os-x-lion))
- Switching Spaces probably fails or does not redraw windows correctly. ([inferred](https://jorvik-software.pages.dev/notes/2026/04/11/when-the-stars-align-redux))

## What you can do

- If Mission Control shows graphical glitches or Spaces are assigned wrongly, run "killall Dock" in Terminal; both restart on their own. **Risk:** The Dock and Mission Control are gone until the restart. Some readers said it did not work. ([reported](https://osxdaily.com/2011/11/23/restart-mission-control-in-os-x-lion))
- If the Dock stops responding whenever you connect or disconnect a display, remove network (SMB) shares from it. **Risk:** You lose those Dock shortcuts. One user's report, not a confirmed cause. ([reported](https://web.archive.org/web/20261118025522/https://discussions.apple.com/thread/256243770), not rechecked)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceAppleEvents`, `kTCCServiceFileProviderDomain`, sending keyboard and mouse events, screen recording, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyDownloadsFolder`, `kTCCServiceSystemPolicyNetworkVolumes`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 37, among them private user data (1), protected system storage (1), security controls (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** 12, for example `com.apple.desktoppicture.cache-delete`, `com.apple.dock.appstore`, `com.apple.dock.downloads`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.Safari`

**Security controls:** `com.apple.private.syspolicy.gatekeeper-override`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`

**Other:** `com.apple.backboardd.detachTouches`, `com.apple.chrono.controls`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.private.AuthorizationServices`, `com.apple.private.DFRSystemAppModal`, `com.apple.private.MobileContainerManager.lookup`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.SkyLight.event-capture.direct-touch`, `com.apple.private.SkyLight.screencapturedirect`, `com.apple.private.SkyLight.systemgestures`, `com.apple.private.SkyLight.user-accessibility-report`, `com.apple.private.backgroundtaskmanagement.manage`, `com.apple.private.controlcenter.controlcentermodule`, `com.apple.private.coreservices.canaccessanysharedfilelist`, `com.apple.private.coreservices.lsuseractivityd.bestappsuggestion`, `com.apple.private.dmd.policy`, `com.apple.private.launchservices.allowedtoforciblyremoveapplicationfromrunninglist`, `com.apple.private.launchservices.disclaimroleasparentapplication`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`, `com.apple.private.screencapturekit.noprompt`, `com.apple.private.screencapturekit.suppress-screen-indicator`, `com.apple.private.skylight.unbounded-event-queue`, `com.apple.private.skylight.universal-owner`, `com.apple.private.uninstalld.client`, `com.apple.private.universalcontrol`, `com.apple.private.wallpaper`, `com.apple.private.windowmanager`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.private.xpc.launchd.job-manager-remove-any`, `com.apple.runningboard.assertions.dock`, `com.apple.synapse.allowBacklinkIndicatorRequests`

</details>

## Files

- `~/Library/Preferences/com.apple.dock.plist`: Per-user preferences, including which apps appear. ([source](https://attack.mitre.org/techniques/T1647/))
- `/System/Library/CoreServices/Dock.app/Contents/Resources/com.apple.dockfixup.plist`: Apple's list of Dock changes a macOS update can apply. ([source](https://support.apple.com/en-us/100755))
- `/Library/Preferences/com.apple.dockfixup.plist`: Optional modified copy from an admin, used when a profile sets AllowDockFixupOverride. ([source](https://support.apple.com/en-us/100755))

## Management profile keys

- `contents-immutable (com.apple.dock)`: If true, blocks Dock changes. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.dock.yaml))
- `static-only (com.apple.dock)`: If true, the Dock uses only static-apps and static-others and ignores the persistent lists. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.dock.yaml))
- `AllowDockFixupOverride (com.apple.dock)`: If true, uses the fixup file in /Library/Preferences at login for new or migrated users, not existing ones. Device channel only. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.dock.yaml))

## launchd jobs

- `com.apple.Dock.agent` (agent): `/System/Library/LaunchAgents/com.apple.Dock.plist`

## Security history

- [CVE-2025-43420](https://support.apple.com/en-us/125634), fixed in macOS Tahoe 26.1: An app may be able to access sensitive user data.
- [CVE-2025-43198](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: An app may be able to access protected user data.
- [CVE-2025-31187](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to modify protected parts of the file system.
- [CVE-2025-30455](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: A malicious app may be able to access private information.
- [CVE-2024-54547](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to access protected user data.

- MITRE ATT&CK [T1647](https://attack.mitre.org/techniques/T1647/) (abused): For example, adversaries can add a malicious application path to the ~/Library/Preferences/com.apple.dock.plist file, which controls apps that appear in the Dock.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [When the Stars Align (Redux)](https://jorvik-software.pages.dev/notes/2026/04/11/when-the-stars-align-redux) (Jorvik Software, 2026-04-11): A developer's tests of how the Dock tracks Spaces on one or several displays. Apple has not confirmed the cause.
2. [Prevent changes to the Dock during macOS system updates](https://support.apple.com/en-us/100755) (Apple Support, 2023-08-25): Apple's archived admin steps for keeping Dock contents unchanged through macOS updates.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- What it connects to

## Discuss Dock

Seen it use too much CPU, or know what is missing here? [Open an issue about Dock](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=Dock%3A%20&process=Dock) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22Dock%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dock.md)
