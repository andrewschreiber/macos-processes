---
name: "lockdownmoded"
summary: "Background process of Lockdown Mode, Apple's optional protection against rare, highly targeted cyberattacks. Probably applies the change when you switch it."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/LockdownMode.framework/Versions/A/XPCServices/lockdownmoded"
kind: agent
launchd_labels: ["com.apple.lockdownmoded"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# lockdownmoded

Background process of Lockdown Mode, Apple's optional protection against rare, highly targeted cyberattacks. Probably applies the change when you switch it.

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/lockdownmoded)

## What you can do

- If the Turn Off button is grayed out, log in with an administrator account and look again in System Settings \> Privacy & Security. **Risk:** Removes the mode's protections. ([hexnode.com](https://www.hexnode.com/forums/topic/unable-to-turn-off-lockdown-mode-in-mac/), reported)
- If a configuration profile will not install or device management enrollment fails, turn Lockdown Mode off, install the profile, then turn it on again. **Risk:** No Lockdown Mode protections until you turn it on again, which restarts the Mac. ([support.apple.com](https://support.apple.com/en-us/105120), documented)

## Is lockdownmoded a virus?

The genuine lockdownmoded is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.lockdownmoded"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/LockdownMode.framework/Versions/A/XPCServices/lockdownmoded`.

## Can I disable lockdownmoded?

- Turning Lockdown Mode on or off would probably fail. No source describes the effect on a mode already on. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Lockdown Mode \> Turn Off, then Turn Off & Restart. No source says that the process then stops running.

## What does lockdownmoded do?

Jamf Threat Labs identifies it as the daemon of Apple's LockdownMode framework; on this Mac it is a launchd agent running as the logged-in user, with entitlements for setting the mode's state in LocalAuthentication, writing NVRAM and requesting a reboot. One Mach service name suggests messages between a user's own devices, but no source confirms this.

**Starts.** On demand.

**Connected with.** Lockdown Mode, System Settings \> Privacy & Security.

**History.** Lockdown Mode came to the Mac with macOS Ventura. In December 2023, Jamf described the separate daemon as an addition seen in iOS 17. No source found says which macOS version first had it.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts.
- **Entitlements:** 28, among them private user data (2), credentials and keys (7), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.lockdownmoded`, `com.apple.private.alloy.lockdownmode-idswake`, `com.apple.usernotifications.delegate.com.apple.LockdownMode`.

<details><summary>All 28 entitlements</summary>

**Private user data**

- `com.apple.private.contacts`
- `com.apple.private.tcc.allow`

**Credentials and keys**

- `com.apple.private.LocalAuthentication.CallerName`
- `com.apple.private.LocalAuthentication.Storage`
- `com.apple.private.LocalAuthentication.Storage.SetLockdownMode`
- `com.apple.private.applecredentialmanager.allow`
- `com.apple.private.applecredentialmanager.devicerestrictedmode.allow`
- `com.apple.private.applecredentialmanager.transportrestrictedmode.configurewhilelocked.allow`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.iokit.nvram-write-access`
- `com.apple.security.exception.iokit-user-client-class`

**Other**

- `application-identifier`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.frontboard.shutdown`
- `com.apple.managedconfiguration.feature-setting.allowLockdownMode`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.admin.writeconfig`
- `com.apple.private.airdrop.settings`
- `com.apple.private.appfirewallclient`
- `com.apple.private.lockdown.reset-pairing`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.xpc.launchd.reboot`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.springboard.CFUserNotification`
- `com.apple.telephonyutilities.callservicesd`

</details>

## launchd jobs

- `com.apple.lockdownmoded` (agent): `/System/Library/LaunchAgents/com.apple.lockdownmoded.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [About Lockdown Mode](https://support.apple.com/en-us/105120) (Apple Support): Apple's full list of the mode's limits, and its rules for profiles and managed devices.
2. [Mac OS Lockdown Mode flawed](https://community.jamf.com/general-discussions-2/mac-os-lockdown-mode-flawed-32895) (Jamf Nation Community, 2024-05-23): Admins report lost Remote Desktop and SSH access on macOS Sonoma, even after the mode is turned off.
3. [Fake Lockdown Mode: A post-exploitation tampering technique](https://www.jamf.com/blog/fake-lockdown-mode/) (Jamf, 2023-12-05): Names the daemon and explains Lockdown Mode's move from user space into the kernel on iOS.

## What is missing

Why it gets busy, how to tell normal work from a problem, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about lockdownmoded](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=lockdownmoded%3A%20&process=lockdownmoded) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22lockdownmoded%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
