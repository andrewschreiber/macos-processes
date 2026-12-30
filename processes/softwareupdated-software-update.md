---
name: "softwareupdated"
summary: "The main Software Update daemon, which checks for macOS updates and runs their download, preparation and installation."
summary_basis: documented
path: "/System/Library/CoreServices/Software Update.app/Contents/Resources/softwareupdated"
kind: daemon
launchd_labels: ["com.apple.softwareupdated"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# softwareupdated

The main Software Update daemon, which checks for macOS updates and runs their download, preparation and installation.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_softwareupdate

[Web page with charts](https://usesour.com/docs/macos/softwareupdated-software-update)

## Why is softwareupdated using so much CPU?

- Preparing and verifying a downloaded macOS update, which can continue while the progress bar appears stuck. ([eclecticlight.co](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/), reported)
- Scheduled update checks, about every 6 hours while the Mac is running, varying with other activity. ([eclecticlight.co](https://eclecticlight.co/2026/02/12/in-the-background-software-update-backup-xprotect-remediator/), reported)
- Downloading the macOS update and related parts, such as cryptex, SFR, Rosetta and recoveryOS. ([eclecticlight.co](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/), reported)
- Clean-up a few minutes after restarting into an updated macOS. ([eclecticlight.co](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/), reported)

**Normal or not?** High CPU use with disk activity during preparation is a sign that the update is still working, even if the progress bar does not move, as described for macOS 26.4.

## What you can do

- If an update seems frozen during preparation, check Activity Monitor for CPU use by softwareupdated or related processes, and for disk activity. If you see both, let the update finish. **Risk:** No risk in looking. The wait can be long, and the time remaining shown can be wrong. ([eclecticlight.co](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/), reported)
- If an expected update is missing, wait about an hour if it is new, then restart the Mac and check again. If it is still missing, try Safe Mode. **Risk:** A restart closes open apps, so save first. Do not restart while an update is being prepared or installed. ([eclecticlight.co](https://eclecticlight.co/2026/08/03/find-an-expected-macos-or-security-data-update/), reported)
- On Big Sur and Monterey, admins fixed Macs that found no updates with: sudo launchctl kickstart -k system/com.apple.softwareupdated **Risk:** May interrupt an update in progress. An MDM vendor reports that it fails on macOS 14.4 and later. ([community.jamf.com](https://community.jamf.com/general-discussions-2/big-sur-can-t-find-updates-28223), reported)
- For managed Macs on macOS 14 or later, move from older MDM update commands to declarative device management. **Risk:** The MDM service must support it, and updates still rely on the same Software Update process. ([addigy.com](https://addigy.com/?p=41521), reported)

## Is softwareupdated a virus?

The genuine softwareupdated is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.softwareupdated"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Software Update.app/Contents/Resources/softwareupdated`.

## Can I disable softwareupdated?

- Software Update may not find or offer available updates. ([eclecticlight.co](https://eclecticlight.co/2026/08/03/find-an-expected-macos-or-security-data-update/), reported)
- macOS updates sent by an MDM service can stall. ([addigy.com](https://addigy.com/?p=41521), reported)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Info button next to Automatic Updates. Turn off "Download new updates when available" and "Install macOS updates". This stops automatic downloads and installs, not the daemon. Security updates then wait for you to install them.

## What does softwareupdated do?

launchd runs it as the \_softwareupdate user, and macOS 26 logs show several state machines that scan, download and track progress. mobileassetd works out which mobile assets need updating, and UpdateBrainService prepares and verifies the update.

**Starts.** On demand.

**Connected with.** Software Update in System Settings, Automatic Updates, softwareupdate command, Updates managed by an organization (MDM).

**History.** In macOS 14.4, Apple stopped permitting launchctl kickstart -k for critical system processes, and MDM vendor Addigy reported its tool could no longer force softwareupdated to restart.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 24 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 4.25 s in the first hour after startup |
| Wakeups, idle desktop | 55 in 30 minutes |
| Memory, login screen | 3.1 to 3.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 47, among them protected system storage (1), security controls (1), credentials and keys (4), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.softwareupdated`, `com.apple.softwareupdated.OSUpdate`, `com.apple.sumaccontroller`.
- **Network:** Apple's host list includes gdmf.apple.com and mesu.apple.com for catalogs, and swscan.apple.com, swcdn.apple.com and updates.cdn-apple.com for updates, on TCP 443 and in some cases 80. Logs show progress reports to xp.apple.com during an update. Downloads can come from a local Content Caching server instead.

<details><summary>All 47 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.critical`

**Security controls**

- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.filevault`
- `com.apple.keystore.stash.access`
- `com.apple.private.LocalAuthentication.ContextData.ExtendedMaxAge`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.iokit.wakerequest`
- `com.apple.private.iokit.assertion-softwareupdate`
- `com.apple.private.iokit.assertonlidclose`

**Other**

- `allow-softwareupdated`
- `com.apple.InstallerDiagnostics.PermittedClient`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.diagnosticpipeline.request`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.osintelligence.inactivity`
- `com.apple.osintelligence.lastlock`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CoreAuthentication.BackgroundUI`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.OAHSoftwareUpdate`
- `com.apple.private.allow-NRDUpdated`
- `com.apple.private.allow-nsurlsession-proxy`
- `com.apple.private.allow-sucore-helper-service`
- `com.apple.private.allow-sumaccontroller`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.bypass-asset-types-check`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.configurationprofiles.bootstraptoken.readwrite`
- `com.apple.private.followup`
- `com.apple.private.launchservices.entitledtoaccessothersessions`
- `com.apple.private.logout.forcecontinue`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.rtcreportingd`
- `com.apple.private.securityd.stash`
- `com.apple.private.seeding.client`
- `com.apple.private.softwareupdate.postlogoutinstall`
- `com.apple.private.softwareupdate.preferences`
- `com.apple.private.softwareupdated-helpers`
- `com.apple.private.softwareupdated.OSUpdate`
- `com.apple.private.suhelperd`
- `com.apple.private.system_installd.connection`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.apple-events`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.seeding.daemon.entitlement`

</details>

## Files

- `/System/Library/AssetsV2/com_apple_MobileAsset_MacSoftwareUpdate/`: Main macOS update download location, as seen in macOS 26 logs. ([source](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/))

## Management profile keys

- `com.apple.configuration.softwareupdate.settings: AutomaticActions (Download, InstallOSUpdates, InstallSecurityUpdate)`: Configures automatic download and install of updates, for example always on, on supervised Macs with macOS 15 or later. ([source](https://developer.apple.com/documentation/devicemanagement/softwareupdatesettings.md))
- `com.apple.configuration.softwareupdate.settings: Deferrals (MajorPeriodInDays, MinorPeriodInDays, SystemPeriodInDays)`: Delays upgrades, updates or non-OS updates by 1 to 90 days. ([source](https://support.apple.com/guide/deployment/dep0578d8b8a/web))
- `com.apple.SoftwareUpdate`: The older update policy payload, which Apple lists as removed, with availability ending at macOS 26.0, in favor of the declarative configuration. ([source](https://developer.apple.com/documentation/devicemanagement/softwareupdate.md))

## launchd jobs

- `com.apple.softwareupdated` (daemon): `/System/Library/LaunchDaemons/com.apple.softwareupdated.plist`

## Security history

- [CVE-2025-43243](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: An app may be able to modify protected parts of the file system. Apple names the component Software Update, not this process.
- [CVE-2025-30442](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to gain elevated privileges. Apple names the component Software Update, not this process.
- [CVE-2025-24282](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to modify protected parts of the file system. Apple names the component Software Update, not this process.
- [CVE-2025-24254](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: A user may be able to elevate privileges. Apple names the component Software Update, not this process.
- [CVE-2025-24231](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to modify protected parts of the file system. Apple names the component Software Update, not this process.

## Discussion elsewhere

1. [Why the macOS 26.4 update appears to freeze](https://eclecticlight.co/2026/03/30/why-the-macos-26-4-update-appears-to-freeze/) (The Eclectic Light Company, 2026-03-30): Explains why the progress bar stalls during preparation.
2. [How macOS 26 Tahoe updates: 2 Finite state machines](https://eclecticlight.co/2026/03/04/how-macos-26-tahoe-updates-2-finite-state-machines/) (The Eclectic Light Company, 2026-03-04): Shows how to follow the state machines in the log and trace a failed update.
3. [How macOS 26 Tahoe updates: 3 Catalogues and preparing to download](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/) (The Eclectic Light Company, 2026-03-09): Details the update catalogs and the work split with mobileassetd.
4. [Find an expected macOS or security data update](https://eclecticlight.co/2026/08/03/find-an-expected-macos-or-security-data-update/) (The Eclectic Light Company, 2026-08-03): Lists causes and steps when an expected update does not appear.
5. [Big Sur can't find updates](https://community.jamf.com/general-discussions-2/big-sur-can-t-find-updates-28223) (Jamf Nation, 2022-08-28): In this 2022 thread, two admins report that restarting the daemon with this command fixed missing updates on Big Sur.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about softwareupdated](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=softwareupdated%3A%20&process=softwareupdated) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22softwareupdated%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
