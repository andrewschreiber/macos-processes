---
name: "HomeEnergyWidgetsExtension"
summary: "Probably supplies the Home app's energy widgets on the Mac, such as Grid Forecast or home electricity usage."
summary_basis: inferred
path: "/System/Applications/Home.app/Contents/PlugIns/HomeEnergyWidgetsExtension.appex/Contents/MacOS/HomeEnergyWidgetsExtension"
kind: app extension
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# HomeEnergyWidgetsExtension

Probably supplies the Home app's energy widgets on the Mac, such as Grid Forecast or home electricity usage.

macOS 14, 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/homeenergywidgetsextension)

## Why it gets busy

- Probably runs briefly when macOS requests new Home energy widget content or shows one in the widget browser. (inferred)

## What you can do

- Remove any Home energy widget from the desktop or Notification Center. On the desktop, click the wallpaper, choose Edit Widgets, then click the widget's Remove button. **Risk:** You lose that widget. Apple documents the removal, but that it stops the process is an inference. ([support.apple.com](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac), inferred)

## Is HomeEnergyWidgetsExtension a virus?

The genuine HomeEnergyWidgetsExtension is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Home.HomeEnergyWidgets"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Applications/Home.app/Contents/PlugIns/HomeEnergyWidgetsExtension.appex/Contents/MacOS/HomeEnergyWidgetsExtension`.

## Can I disable HomeEnergyWidgetsExtension?

- Home energy widgets would probably stop updating or appear empty. (inferred)

## What does HomeEnergyWidgetsExtension do?

This extension inside Home.app links WidgetKit, HomeEnergyUI and EnergyKitFoundation, and has HomeKit, energy and location entitlements. No Apple page found names it or lists which energy widgets it offers on the Mac.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Home app, Desktop and Notification Center widgets, Grid Forecast, Home electricity usage and rates.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 15 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.6 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceEnergyKitGuidance`, `kTCCServiceWillow`.
- **Entitlements:** 42, among them private user data (2), protected system storage (2), credentials and keys (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** It has the sandbox entitlement for outgoing network connections. Apple says Grid Forecast in the Home app needs the internet and Location Services. The servers this process contacts are not documented in the sources found.

<details><summary>All 42 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.security.personal-information.location`

**Protected system storage**

- `com.apple.private.security.storage.Home`
- `com.apple.private.security.storage.HomeKit`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.system.diagnostics.iokit-properties`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.application-identifier`
- `com.apple.developer.energykit`
- `com.apple.developer.homekit`
- `com.apple.energykit.client`
- `com.apple.frontboard.launchapplications`
- `com.apple.homekit.private-spi-access`
- `com.apple.intents.extension.discovery`
- `com.apple.locationd.authorizeapplications`
- `com.apple.locationd.effective_bundle`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.energykit`
- `com.apple.private.homeenergy`
- `com.apple.private.homekit.allow-secure-access`
- `com.apple.private.homekit.diagnostics`
- `com.apple.private.homekit.home-location`
- `com.apple.private.homekit.location`
- `com.apple.private.homekit.wallet-key`
- `com.apple.private.security.container-required`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.system-application`
- `com.apple.runningboard.launchprocess`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-write`
- `com.apple.springboard-ui.client`
- `com.apple.springboard.launchapplications`
- `com.apple.springboard.opensensitiveurl`
- `platform-application`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about HomeEnergyWidgetsExtension](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=HomeEnergyWidgetsExtension%3A%20&process=HomeEnergyWidgetsExtension) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22HomeEnergyWidgetsExtension%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
