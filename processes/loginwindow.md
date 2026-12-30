---
name: "loginwindow"
summary: "Shows the login window, coordinates authentication, sets up the user session, then manages Force Quit, logout, restart, and shutdown."
summary_basis: documented
path: "/System/Library/CoreServices/loginwindow.app/Contents/MacOS/loginwindow"
kind: daemon
launchd_labels: ["com.apple.loginwindow"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# loginwindow

Shows the login window, coordinates authentication, sets up the user session, then manages Force Quit, logout, restart, and shutdown.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/loginwindow)

## Why it gets busy

- A login: it sets up the user environment, starts the desktop apps, and loads login items. ([eclecticlight.co](https://eclecticlight.co/2023/03/18/loginwindow-does-more-than-log-you-in/), reported)
- A logout, restart, or shutdown: it must quit every foreground and background user process. ([developer.apple.com](https://developer.apple.com/library/mac/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/Lifecycle.html), documented)

**Normal or not?** Howard Oakley of The Eclectic Light Company says it should not use significant CPU or memory more than a few seconds after login. He suggested third-party software as a likely cause of one reader's growing memory use.

## What you can do

- If unwanted apps return at each login, deselect "Reopen windows when logging back in" in the dialog that appears when you log out, restart, or shut down. **Risk:** Open apps and windows do not come back. ([support.apple.com](https://support.apple.com/en-bn/102318), documented)
- If an unresponsive app stops a logout or restart, quit it in the Force Quit window, then try again. **Risk:** Unsaved changes in that app can be lost. ([developer.apple.com](https://developer.apple.com/library/mac/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/Lifecycle.html), documented)

## Is loginwindow a virus?

The genuine loginwindow is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.loginwindow"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/loginwindow.app/Contents/MacOS/loginwindow`.

## Can I disable loginwindow?

- Force quitting a user's loginwindow logs that user out at once and closes apps without saving, so data can be lost (reported in 2015). ([osxdaily.com](https://osxdaily.com/?p=53606), reported)
- The login window, Force Quit window, and normal logout, restart, and shutdown probably depend on it. ([developer.apple.com](https://developer.apple.com/library/mac/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/Lifecycle.html), inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does loginwindow do?

launchd starts it as the final part of system initialization. It also handles fast user switching and cancels a logout if a foreground app does not respond within 45 seconds.

**Starts.** On demand.

**Connected with.** Login window and lock screen, Force Quit window, Log Out, Restart, and Shut Down, Fast user switching, Reopen windows when logging back in.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.74 s in the first hour after startup |
| Wakeups, idle desktop | 29 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 9.4 to 9.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, sending keyboard and mouse events, screen recording.
- **Entitlements:** 103, among them private user data (1), protected system storage (3), security controls (1), credentials and keys (15), kernel and hardware (5), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.loginwindow`.

<details><summary>All 103 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.Trash`
- `com.apple.private.security.storage.universalaccess`
- `com.apple.rootless.xpc.effective-root`

**Security controls**

- `com.apple.private.endpoint-security.submit.lw`

**Credentials and keys**

- `com.apple.keystore.config.set`
- `com.apple.keystore.console`
- `com.apple.keystore.device`
- `com.apple.keystore.device.smart-card`
- `com.apple.keystore.domain.console`
- `com.apple.keystore.stash.access`
- `com.apple.private.LocalAuthentication.ExtractCredential`
- `com.apple.private.LocalAuthentication.SaveExtractableCredential`
- `com.apple.private.LocalAuthentication.Storage`
- `com.apple.private.LocalAuthentication.Storage.MacBuddyPassword`
- `com.apple.private.applefdekeystore.deletepassphrase`
- `com.apple.private.applefdekeystore.readpassphrase`
- `com.apple.private.ctk.configuration-allowed-for-bundles`
- `com.apple.private.securityd.keychain-master-key-extraction`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.hid.client.event-monitor`
- `com.apple.private.iokit.assertonlidclose`
- `com.apple.private.iokit.rootdomain-set-property`
- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.security.nvram.recovery-boot-mode`

**Network and iCloud**

- `com.apple.icloud.findmydeviced.access`

**Other**

- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.ahp`
- `com.apple.authorization.extract-password`
- `com.apple.bluetooth.system`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.AuthenticationServicesAgent.fileVaultRecoveryKeys`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.SkyLight.displaycontrol`
- `com.apple.private.SkyLight.loginwindow`
- `com.apple.private.SkyLight.screencapturedirect`
- `com.apple.private.SkyLight.user-accessibility-report`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.appleevents.allowedtobesystemprocess`
- `com.apple.private.appletamanager.allow`
- `com.apple.private.aqua.createSession`
- `com.apple.private.backgroundtaskmanagement.manage`
- `com.apple.private.bmk.allow`
- `com.apple.private.boot-time-install`
- `com.apple.private.commercekit.appstore`
- `com.apple.private.configurationprofiles.bootstraptoken.readonly`
- `com.apple.private.controlcenter.controlcentermodule`
- `com.apple.private.coreservices.canmanagebackgroundtasks`
- `com.apple.private.findmymacd.spi`
- `com.apple.private.hibernation.set-preview`
- `com.apple.private.launchservices.allowedtosetconnection.csuiagent`
- `com.apple.private.launchservices.disclaimroleasparentapplication`
- `com.apple.private.launchservices.quithandler`
- `com.apple.private.logind.spi`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.mbsystemadministration`
- `com.apple.private.mobileinboxupdater.xpc`
- `com.apple.private.netfs.server.control`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.octagon`
- `com.apple.private.opendirectoryd.BootstrapToken`
- `com.apple.private.opendirectoryd.identity`
- `com.apple.private.opendirectoryd.securetoken`
- `com.apple.private.platformsso.agent`
- `com.apple.private.pluginkit.manager`
- `com.apple.private.runningboard.roles`
- `com.apple.private.screencapturekit.noprompt`
- `com.apple.private.screencapturekit.suppress-screen-indicator`
- `com.apple.private.security.clear-library-validation`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.securityd.stash`
- `com.apple.private.sessionagent.sessionowner`
- `com.apple.private.sessionagent.spi`
- `com.apple.private.sessionmanager`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.skylight.plugin-power`
- `com.apple.private.skylight.unconditional-activation`
- `com.apple.private.softwareupdated.OSUpdate`
- `com.apple.private.system-banner-client`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.wallpaper`
- `com.apple.private.xpc.launchd.job-manager`
- `com.apple.private.xpc.launchd.job-manager-remove-any`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.private.xpc.launchd.service-hold`
- `com.apple.runningboard.launchprocess`
- `com.apple.securebackupd.access`
- `com.apple.security.application-groups`
- `com.apple.security.exception.process-info-listpids`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.selectivesharing.session_system`
- `com.apple.selectivesharing.system`
- `com.apple.systemstatus.domains`
- `com.apple.usermanagerd.persona.login`
- `com.apple.wifi.associate`
- `com.apple.wifi.events`
- `com.apple.wifi.events.private`
- `com.apple.wifi.scan`

</details>

## Files

- `/Library/Preferences/com.apple.loginwindow.plist`: System-wide preferences, including login and logout hooks. Check unexpected LoginHook or LogoutHook keys. ([source](https://attack.mitre.org/techniques/T1037/002/))
- `~/Library/Preferences/ByHost/com.apple.loginwindow.[UUID].plist`: Apps to reopen at the next login. ([source](https://attack.mitre.org/techniques/T1547/007/))

## Management profile keys

- `com.apple.loginwindow: SHOWFULLNAME`: True shows a name and password dialog; false shows a list of users. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.loginwindow.yaml))
- `com.apple.loginwindow: DisableConsoleAccess`: If true, ignores the special user name \>console, which gives a command line interface. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.loginwindow.yaml))
- `com.apple.loginwindow: DisableScreenLockImmediate`: If true, disables immediate Screen Lock. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.loginwindow.yaml))

## launchd jobs

- `com.apple.loginwindow` (daemon): `/System/Library/LaunchDaemons/com.apple.loginwindow.plist`

## Security history

- [CVE-2026-114017](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to gain root privileges.
- [CVE-2026-43766](https://support.apple.com/128067), fixed in macOS Tahoe 26.6: An attacker with physical access to a locked device may be able to view sensitive user information.
- [CVE-2023-42935](https://support.apple.com/en-us/109051), fixed in macOS Sonoma 14.1: A local attacker may be able to view the previous logged in user's desktop from the fast user switching screen.
- [CVE-2023-42861](https://support.apple.com/en-us/109051), fixed in macOS Sonoma 14.1: An attacker with knowledge of a standard user's credentials can unlock another standard user's locked screen on the same Mac. Apple names the component Login Window, not this process.

- MITRE ATT&CK [T1037.002](https://attack.mitre.org/techniques/T1037/002/) (abused): The plist file is located in the /Library/Preferences/com.apple.loginwindow.plist file and can be modified using the defaults command-line utility.
- MITRE ATT&CK [T1547.007](https://attack.mitre.org/techniques/T1547/007/) (abused): Adversaries can establish Persistence by adding a malicious application path to the com.apple.loginwindow.\[UUID\].plist file to execute payloads when a user logs in.

## Discussion elsewhere

1. [The Life Cycle of a Daemon](https://developer.apple.com/library/mac/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/Lifecycle.html) (Apple Developer): Apple's older but detailed account of login, session setup, and how logout ends user processes.
2. [Login Window device management payload settings](https://support.apple.com/guide/deployment/dep2a822b29/web) (Apple Support): For admins: lists the login window options for device management, including access lists and scripts.
3. [loginwindow does more than log you in](https://eclecticlight.co/2023/03/18/loginwindow-does-more-than-log-you-in/) (The Eclectic Light Company, 2023-03-18): Follows the process from startup to shutdown; the author answers questions about high resource use in the comments.
4. [Logging in and out in Sierra's log](https://eclecticlight.co/2017/08/12/logging-in-and-out-in-sierras-log) (The Eclectic Light Company, 2017-08-12): Shows the log messages for each stage of logout and login, based on macOS Sierra.

## What is missing

A supported way to turn it off, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about loginwindow](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=loginwindow%3A%20&process=loginwindow) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22loginwindow%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
