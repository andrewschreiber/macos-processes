---
name: "accessoryupdaterd"
summary: "Checks for and installs firmware updates on supported Apple accessories, such as AirPods and Magic keyboards, mice and trackpads."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/Support/accessoryupdaterd"
kind: daemon
launchd_labels: ["com.apple.accessoryupdaterd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# accessoryupdaterd

Checks for and installs firmware updates on supported Apple accessories, such as AirPods and Magic keyboards, mice and trackpads.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_accessoryupdater

[Web page with charts](https://usesour.com/docs/macos/accessoryupdaterd)

## Why is accessoryupdaterd using so much CPU?

- A supported accessory is detected, connected or paired, or a periodic check runs. ([bytetally.app](https://bytetally.app/en/process/accessoryupdaterd/), reported)
- Sustained CPU use with no disk or network activity, seen by one user on macOS 14.5 after upgrading from Ventura; no confirmed cause was found. ([forums.appleinsider.com](https://forums.appleinsider.com/discussion/comment/3448209), reported, not rechecked)

## What you can do

- If it keeps using CPU, look at the devices listed in Bluetooth settings. Turn Bluetooth off briefly to see if the activity stops. This is a test, not a confirmed fix. **Risk:** Bluetooth keyboards, mice and headphones disconnect. Have a wired or built-in keyboard and pointer ready. ([forums.appleinsider.com](https://forums.appleinsider.com/discussion/comment/3448209), reported, not rechecked)
- Look in Console for accessory update errors. **Risk:** None; reading the log only helps find the cause. ([forums.appleinsider.com](https://forums.appleinsider.com/discussion/comment/3448209), reported, not rechecked)
- If AirPods firmware is not updating, connect them to the Mac with Bluetooth and Wi-Fi on, then leave them in the charging case, on power with the lid closed, for at least 30 minutes. **Risk:** AirPods are unusable while you wait. ([support.apple.com](https://support.apple.com/en-us/106340), documented)

## Is accessoryupdaterd a virus?

The genuine accessoryupdaterd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessoryupdaterd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/Support/accessoryupdaterd`.

## Can I disable accessoryupdaterd?

- Firmware updates for supported accessories can be delayed or fail, so they may miss security and compatibility fixes. ([bytetally.app](https://bytetally.app/en/process/accessoryupdaterd/), reported)

**`launchctl disable`** (`com.apple.accessoryupdaterd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does accessoryupdaterd do?

launchd starts this daemon, part of Apple's private MobileAccessoryUpdater framework, at load under its own account, \_accessoryupdater. One third-party review of its updater plugins also lists some Beats products, Apple displays, and some USB-C, Thunderbolt and Lightning accessories; Apple has no man page for it.

**Starts.** At startup.

**Connected with.** AirPods firmware updates, Magic Keyboard, Magic Mouse and Magic Trackpad firmware, Bluetooth accessories, USB-C and Thunderbolt accessories.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.41 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.5 to 2.6 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events, `kTCCServiceLiverpool`.
- **Entitlements:** 26, among them private user data (1), protected system storage (1), kernel and hardware (4), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.MobileAccessoryUpdater`, `com.apple.MobileAccessoryUpdater.defaultClient`, `com.apple.accessoryupdater.launchauhelper`.
- **Network:** It reportedly contacts Apple briefly for update metadata or firmware when an eligible device is connected. We found no published Apple list of its servers.

<details><summary>All 26 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.restricted-nvram-variables.heritable`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-privileged`
- `com.apple.iokit.IOPort.TRM.user-access`
- `com.apple.iokit.IOPort.user-access`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.buddyAccess`
- `com.apple.private.cloudkit.setEnvironment`
- `com.apple.private.cloudkit.systemLaunchDaemonAccess`
- `iCloud Services`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.OSUpdate.SUOSUUpdateController`
- `com.apple.afu.userclientaccess`
- `com.apple.application-identifier`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.SoftwareUpdate.ExternalUpdateProvider`
- `com.apple.private.accessories.transport-client`
- `com.apple.private.accessoryupdater.client`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.corespeech.xpc`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.osanalytics.write-logs.allow`
- `com.apple.private.softwareupdated.OSUpdate`
- `com.apple.private.xpc.launchd.per-user-lookup`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## launchd jobs

- `com.apple.accessoryupdaterd` (daemon): `/System/Library/LaunchDaemons/com.apple.accessoryupdaterd.plist`

## Security history

- [CVE-2024-54536](https://support.apple.com/en-us/121839), fixed in macOS Sequoia 15.2: An app may be able to edit NVRAM variables. Apple names the component MobileAccessoryUpdater, not this process.
- [CVE-2022-22672](https://support.apple.com/en-us/102882), fixed in macOS Monterey 12.3: A malicious application may be able to execute arbitrary code with kernel privileges. Apple names the component MobileAccessoryUpdater, not this process.

## Discussion elsewhere

1. [macOS Process Mobileassetupdaterd Hogging CPU](https://forums.appleinsider.com/discussion/comment/3448209) (AppleInsider Forums): User report of high CPU on macOS 14.5, with replies on narrowing down the cause.
2. [accessoryupdaterd on macOS: Network Use and Safety](https://bytetally.app/en/process/accessoryupdaterd/) (Bytetally, 2026-08-08): Lists accessory types found in its updater plugins; also promotes the vendor's network monitoring app.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about accessoryupdaterd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryupdaterd%3A%20&process=accessoryupdaterd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryupdaterd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
