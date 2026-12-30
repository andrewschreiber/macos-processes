---
name: "ManagedPreferencesSubscriber"
summary: "Declarative device management plug-in that applies app allow and deny rules from an organization's device management service."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedPreferencesSubscriber.xpc/Contents/MacOS/ManagedPreferencesSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedPreferencesSubscriber

Declarative device management plug-in that applies app allow and deny rules from an organization's device management service.

macOS 26, 27 · Macs and VMs · XPC service, runs as \_rmd

[Web page with charts](https://usesour.com/docs/macos/managedpreferencessubscriber)

## Why it gets busy

- A new or changed app settings declaration arrives; one published log shows about 6 seconds of processing. ([intuneirl.com](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/), reported)

**Normal or not?** In one macOS 27 log, a good run shows "starting processing configurations", then "finished processing configurations"; a rejected rule logs "Failed to apply new configuration" with the reason.

## What you can do

- If the log says "Binary identifier has no usable fields", find the binary rule with only a Signing State in the device management service. Add a CD Hash, Team ID or Signing ID, or remove the rule. **Risk:** Once the profile is accepted, all its rules take effect, and overly broad ones can block needed apps. ([intuneirl.com](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/), reported)
- If a rule blocks the wrong apps, remove its assignment in the device management service and sync the Mac. **Risk:** Loses that assignment's app restrictions. ([intuneirl.com](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/), reported)

## Is ManagedPreferencesSubscriber a virus?

The genuine ManagedPreferencesSubscriber is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.ManagedPreferencesSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/ManagedPreferencesSubscriber.xpc/Contents/MacOS/ManagedPreferencesSubscriber`.

## Can I disable ManagedPreferencesSubscriber?

- New or changed app rules would probably not be applied. (inferred)

## What does ManagedPreferencesSubscriber do?

Published macOS 27 logs show remotemanagementd fetching a declaration and triggering this plug-in, which logs an installed profile, while managedeventsd enforces the rules at app launch. The logs cover only the app settings declaration, so other types it may handle are not known.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Device management (MDM), Declarative device management, Allowed and denied apps and binaries on managed Macs.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.application-identifier`
- `com.apple.private.managedclient.configurationprofiles.installsource`
- `com.apple.private.remotemanagement.subscriber`

</details>

## Management profile keys

- `com.apple.configuration.app.settings: Allowed.AllowedBinaries`: Only binaries matching the listed identifiers can run. Each rule needs a CDHash or TeamID. Requires macOS 27 and supervision. ([source](https://developer.apple.com/documentation/devicemanagement/appsettings.md))
- `com.apple.configuration.app.settings: Allowed.DeniedBinaries`: Blocks binaries matching the listed identifiers. Each rule needs a CDHash, TeamID or SigningID. Requires macOS 27 and supervision. ([source](https://developer.apple.com/documentation/devicemanagement/appsettings.md))
- `com.apple.configuration.app.settings: Allowed.AlwaysAllowManagedApps`: Adds managed apps to the effective allow list when AllowedBinaries is present. ([source](https://support.apple.com/guide/deployment/depd65c456fa/web))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [WDAC for macOS? App Control on macOS 27 with Intune](https://intuneirl.com/wdac-for-macos-app-control-on-macos-27-with-intune/) (intuneirl.com, 2026-10-01): Timed logs of app rules being applied, replaced and rejected, with the full Intune setup.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ManagedPreferencesSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedPreferencesSubscriber%3A%20&process=ManagedPreferencesSubscriber) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedPreferencesSubscriber%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
