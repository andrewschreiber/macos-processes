---
name: "SoftwareUpdateNotificationManager"
summary: "Shows macOS software update notifications, such as an available update or an imminent restart."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/SoftwareUpdate.framework/Resources/SoftwareUpdateNotificationManager.app/Contents/MacOS/SoftwareUpdateNotificationManager"
kind: agent
launchd_labels: ["com.apple.SoftwareUpdateNotificationManager"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SoftwareUpdateNotificationManager

Shows macOS software update notifications, such as an available update or an imminent restart.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Software Update in System Settings, macOS update notifications, Update Tonight, Restart countdown for updates, Managed update enforcement (MDM) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about SoftwareUpdateNotificationManager](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoftwareUpdateNotificationManager%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoftwareUpdateNotificationManager%3A%20&process=SoftwareUpdateNotificationManager) |

## What it does

It is a per-user launchd agent inside Apple's private SoftwareUpdate framework, although its man page calls it a system daemon. Logs show it is a client of softwareupdated and runs the 60-second restart countdown before restarting the Mac, and Apple says it has no configuration options and should not be run manually.

**History.** Its man page is dated April 4, 2018, and an online archive lists it under macOS Mojave.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.SoftwareUpdateNotificationManager"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SoftwareUpdate.framework/Resources/SoftwareUpdateNotificationManager.app/Contents/MacOS/SoftwareUpdateNotificationManager`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 8.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- macOS update notifications would probably not appear. (inferred)
- The update restart countdown may not appear or finish, because logs show this process taking part in it. (inferred)

## Why it gets busy

- The list of available updates changes; a 2020 log shows it briefly holding a background power assertion meanwhile. ([reported](https://developer.apple.com/forums/content/attachment/196c6171-613a-4663-9c42-ce7596c4afcc))
- A user on macOS 12.5 reported that it and softwareupdated ran almost constantly, together using more than 200% CPU, with no confirmed cause found. ([reported](https://web.archive.org/web/20261116093712/https://discussions.apple.com/thread/254097495), not rechecked)

## What you can do

- To see whether an overnight install was armed, ran or was canceled, run: log show --last 1d --style compact --predicate 'process IN {"softwareupdated","SoftwareUpdateNotificationManager"}' **Risk:** Only reads the log. SOFA warns against running softwareupdate -l as root meanwhile, because that can cancel an armed install. ([reported](https://sofa.macadmins.io/updates/))
- To stop automatic macOS installs, turn off Install macOS updates in System Settings \> General \> Software Update, under the info button next to Automatic Updates. **Risk:** Security fixes in macOS updates then wait for you. Apple's page does not say this stops notifications. ([documented](https://support.apple.com/guide/mac-help/software-update-settings-on-mac-mchla7037245/mac))
- To delay major upgrade notifications, use the defaults command to set MajorOSUserNotificationDate to a future date in each user's com.apple.SoftwareUpdate preferences. The article's example date has passed. **Risk:** Reported in 2024 for the Sonoma upgrade notice, so it may not work on newer versions. It only hides the notice. ([reported](https://eclecticlight.co/2024/02/12/can-you-avoid-a-forced-upgrade-to-sonoma/))

## What it can reach

- **Entitlements:** 34, among them security controls (1), credentials and keys (4), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.SoftwareUpdateNotificationManagerService`, `com.apple.usernotifications.delegate.com.apple.SoftwareUpdateNotification`.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.filevault`, `com.apple.private.LocalAuthentication.CallerName`, `com.apple.private.LocalAuthentication.ContextData.ExtendedMaxAge`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.iokit.wakerequest`, `com.apple.private.iokit.assertion-softwareupdate`, `com.apple.private.iokit.assertonlidclose`

**Other:** `com.apple.authkit.client.internal`, `com.apple.ecosystem.deprecationwarning.access`, `com.apple.private.AuthorizationServices`, `com.apple.private.CoreAuthentication.BackgroundUI`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.SoftwareUpdate.Client`, `com.apple.private.SoftwareUpdate.Client.NotificationManager`, `com.apple.private.SoftwareUpdateNotificationManagerService`, `com.apple.private.accounts.allaccounts`, `com.apple.private.configurationprofiles.bootstraptoken.readwrite`, `com.apple.private.ecosystem.deprecationwarning`, `com.apple.private.ecosystem.unsupportedapplicationlist`, `com.apple.private.followup`, `com.apple.private.logout.forcecontinue`, `com.apple.private.mobilestoredemo.enabledemo`, `com.apple.private.opendirectoryd.ownership.read`, `com.apple.private.rtcreportingd`, `com.apple.private.securityd.stash`, `com.apple.private.sessionagent.spi`, `com.apple.private.softwareupdate.postlogoutinstall`, `com.apple.private.softwareupdate.preferences`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.private.suhelperd`, `com.apple.private.system_installd.connection`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Preferences/com.apple.SoftwareUpdate.plist`: Per-user preferences. Holds MajorOSUserNotificationDate, which the process checks before it posts a major upgrade notification. ([source](https://eclecticlight.co/2024/02/12/can-you-avoid-a-forced-upgrade-to-sonoma/))

## Management profile keys

- `Notifications (com.apple.configuration.softwareupdate.settings)`: For enforced updates on macOS 15 or later. True (default) shows all enforcement notifications; False shows only the one-hour notice before the deadline and the restart countdown. ([source](https://support.apple.com/guide/deployment/dep0578d8b8a/web))

## launchd jobs

- `com.apple.SoftwareUpdateNotificationManager` (agent), session: LoginWindow, Aqua: `/System/Library/LaunchAgents/com.apple.SoftwareUpdateNotificationManager.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How your Mac can update macOS when you don't want it to](https://eclecticlight.co/2025/02/27/how-your-mac-can-update-macos-when-you-dont-want-it-to/) (The Eclectic Light Company, 2025-02-27): Traces an unwanted overnight update from 15.1.1 to 15.3.1 through the log.
2. [Can you avoid a forced upgrade to Sonoma?](https://eclecticlight.co/2024/02/12/can-you-avoid-a-forced-upgrade-to-sonoma/) (The Eclectic Light Company, 2024-02-12): Shows how the process decides when to post a major upgrade notice, and how to delay it.
3. [DDM Software Update Logs](https://www.sudoade.com/ddm-software-update-logs-2/) (sudoade.com): Log lines from a managed update to macOS 14.1.1, including this process's forced restart.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss SoftwareUpdateNotificationManager

Seen it use too much CPU, or know what is missing here? [Open an issue about SoftwareUpdateNotificationManager](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SoftwareUpdateNotificationManager%3A%20&process=SoftwareUpdateNotificationManager) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SoftwareUpdateNotificationManager%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/softwareupdatenotificationmanager.md)
