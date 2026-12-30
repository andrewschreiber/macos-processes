---
name: "sysdiagnose_helper"
summary: "Runs critical sub-tasks in separate processes for sysdiagnose, the macOS tool that collects logs and system state for troubleshooting."
summary_basis: documented
path: "/usr/libexec/sysdiagnose_helper"
kind: daemon and agent
launchd_labels: ["com.apple.sysdiagnose_agent","com.apple.sysdiagnose_helper"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# sysdiagnose\_helper

Runs critical sub-tasks in separate processes for sysdiagnose, the macOS tool that collects logs and system state for troubleshooting.

macOS 13 to 27 · Not seen running yet · daemon and agent, runs as the logged-in user or root

[Web page with charts](https://usesour.com/docs/macos/sysdiagnose_helper)

## Why it gets busy

- Probably a running sysdiagnose, which includes a spindump, system logs, crash reports, a System Profiler report and disk usage. ([keith.github.io](https://keith.github.io/xcode-man-pages/sysdiagnose.1.html), inferred)
- Someone pressed Control-Option-Command-Shift-Period, perhaps by accident, which starts a sysdiagnose. ([unix.com](https://www.unix.com/man-page/mojave/1/sysdiagnose), documented)

**Normal or not?** Activity during a sysdiagnose is normal; it takes several minutes, then shows you where the archive was saved.

## What you can do

- If you started sysdiagnose in Terminal, press Control-Backslash in that window to cancel. **Risk:** No complete archive from that run. ([keith.github.io](https://keith.github.io/xcode-man-pages/sysdiagnose.1.html), documented)
- If collections start unexpectedly, check whether a key remapping tool or macro sends Control-Option-Command-Shift-Period, and change it. **Risk:** Changes your shortcuts on that key combination. ([unix.com](https://www.unix.com/man-page/mojave/1/sysdiagnose), inferred)

## Is sysdiagnose\_helper a virus?

The genuine sysdiagnose\_helper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.sysdiagnose_helper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/sysdiagnose_helper`.

## Can I disable sysdiagnose\_helper?

- Sysdiagnose collections probably become incomplete or fail. ([unix.com](https://www.unix.com/man-page/mojave/8/sysdiagnose_helper/), inferred)

## What does sysdiagnose\_helper do?

Apple's man page says the separate processes make sysdiagnose more stable and reliable. launchd runs com.apple.sysdiagnose\_helper as root and com.apple.sysdiagnose\_agent as the logged-in user; the entitlements cover diagnostic data including Wi-Fi, battery, logging and configuration profiles.

**Starts.** On demand.

**Connected with.** sysdiagnose command in Terminal, System Diagnostics in Activity Monitor, Control-Option-Command-Shift-Period keyboard shortcut.

**History.** The man page is dated November 10, 2016, and was already included with macOS Mojave.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 52, among them private user data (1), security controls (1), kernel and hardware (5), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.sysdiagnose_agent`, `com.apple.sysdiagnose_helper`.

<details><summary>All 52 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow-prompting`

**Security controls**

- `com.apple.private.endpoint-security.xpc`

**Kernel and hardware**

- `com.apple.hid.AppleDeviceManagementHIDFilter.entitlement`
- `com.apple.hid.manager.user-access-protected`
- `com.apple.private.iokit.batterydata`
- `com.apple.private.iokit.batterydataprecise`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.networkrelay.diagnostic`

**Other**

- `application-identifier`
- `com.apple.aiml.rapidresourcedelivery.read-config`
- `com.apple.centaurid.xpc`
- `com.apple.corecapture.manager-access`
- `com.apple.generativeexperiences.sysdiagnose`
- `com.apple.intelligenceplatform.Sysdiagnose`
- `com.apple.managedconfiguration.profiled.profile`
- `com.apple.modelmanager.inference`
- `com.apple.nearbyd.diagnostics`
- `com.apple.nfcd.hwmanager`
- `com.apple.nfcd.session.se`
- `com.apple.nfcd.session.selogging`
- `com.apple.polaris.client`
- `com.apple.private.CoreRepairCore.repairInfo`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.private.appmanagedfeatures.configuration`
- `com.apple.private.container.debug`
- `com.apple.private.device-configuration.diagnostics`
- `com.apple.private.eligibilityd.dumpSysdiagnoseDataToDir`
- `com.apple.private.eyecandy.sysdiagnose`
- `com.apple.private.libnotify.statecapture`
- `com.apple.private.logging.diagnostic`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.notificationcenter-system`
- `com.apple.private.osanalytics.defaults.allow`
- `com.apple.private.psg.internal`
- `com.apple.private.wifivelocity`
- `com.apple.proactive.PersonalizationPortrait.Internal`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.statecapture`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.system-groups`
- `com.apple.springboard.statedump`
- `com.apple.sysmond.client`
- `com.apple.tailspin.dump-output`
- `com.apple.tailspin.symbolication`
- `com.apple.trial.status.deployment-environment.allow`
- `com.apple.triald.internal`
- `com.apple.triald.system.internal`
- `com.apple.wifi.manager-access`
- `com.apple.wifivelocity`
- `com.apple.wirelessinsightsd.manager-access`

</details>

## Files

- `/var/tmp`: Default folder for sysdiagnose archives, which can be large and contain personal information; the -f option changes it. ([source](https://eclecticlight.co/2026/06/27/explainer-sysdiagnose-and-logarchives/))

## launchd jobs

- `com.apple.sysdiagnose_agent` (agent): `/System/Library/LaunchAgents/com.apple.sysdiagnose_agent.plist`
- `com.apple.sysdiagnose_helper` (daemon): `/System/Library/LaunchDaemons/com.apple.sysdiagnose_helper.plist`

## Security history

- [CVE-2020-9786](https://support.apple.com/103028), fixed in Security Update 2020-002 for macOS Mojave 10.14.6 and High Sierra 10.13.6: An application may be able to trigger a sysdiagnose. Apple names the component sysdiagnose, not this process.

## Discussion elsewhere

1. [Explainer: sysdiagnose and logarchives](https://eclecticlight.co/2026/06/27/explainer-sysdiagnose-and-logarchives/) (eclecticlight.co, 2026-06-27): Explains how to create a sysdiagnose, what the archive holds, and how to open its log archive. Does not name the helper.
2. [sysdiagnose(1) General Commands Manual](https://keith.github.io/xcode-man-pages/sysdiagnose.1.html) (keith.github.io): Lists what sysdiagnose collects and every option, including those that skip parts.
3. [sysdiagnose\_helper(8) mojave man page](https://www.unix.com/man-page/mojave/8/sysdiagnose_helper/) (unix.com, 2016-11-10): Online copy of Apple's short man page for this helper.

## What is missing

A supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about sysdiagnose\_helper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=sysdiagnose_helper%3A%20&process=sysdiagnose_helper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22sysdiagnose_helper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
