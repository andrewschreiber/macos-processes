---
name: "nearbyd"
summary: "Apple's proximity daemon. It powers spatial interaction between nearby devices, using ultra wideband and other wireless technologies."
summary_basis: documented
path: "/usr/libexec/nearbyd"
kind: daemon
launchd_labels: ["com.apple.nearbyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nearbyd

Apple's proximity daemon. It powers spatial interaction between nearby devices, using ultra wideband and other wireless technologies.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_nearbyd |
| Starts | Restarted under conditions |
| Connected with | Nearby Interaction in apps, AirDrop, AirPods detection and pairing, Finding AirTags |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about nearbyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nearbyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nearbyd%3A%20&process=nearbyd) |

## What it does

Its Mach service names refer to Nearby Interaction, Apple's framework that gives apps the distance and direction of nearby devices. Apple's list of products with an Ultra Wideband chip names iPhone, Apple Watch, AirTag, HomePod and AirPods case models, but no Mac, so its presence does not show that a Mac has one.

**History.** Its man page says it first appeared in macOS 10.14 and iOS 12.0.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.nearbyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nearbyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.5 MB |
| CPU time, idle desktop | 0.16 s in 30 minutes, 0.4 s in the first hour after startup |
| Wakeups, idle desktop | 789 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.nearbyd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- AirPods detection and automatic pairing, AirDrop, and the search for AirTags are said to rely on it; the source gives no test on a Mac. ([reported](https://www.sir-apfelot.de/nearbyd-prozess-mac-63984/))
- Apps using Nearby Interaction would probably fail to start or keep a session, because nearbyd hosts its Mach services. (inferred)

## Why it gets busy

**Normal or not?** It normally runs all the time as the user \_nearbyd, from /usr/libexec/nearbyd, kept alive by its launchd system daemon job.

## What it can reach

- **Privacy:** Apple lets it use without asking you: camera.
- **Entitlements:** 80, among them private user data (4), protected system storage (1), credentials and keys (3), kernel and hardware (8), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.nearbyd.xpc.nearbyinteraction`, `com.apple.nearbyd.xpc.nearbyinteraction.observer`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`, `com.apple.private.tcc.manager.access.read`, `com.apple.private.tcc.manager.check-by-audit-token`, `com.apple.private.tcc.manager.get-identity-for-credential`

**Protected system storage:** `com.apple.private.security.storage.Location`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.aop.hid-driver.hid-service.pdr`, `com.apple.aop.hid-driver.user-client`, `com.apple.hid.system.fast-path-motion-event-privileged`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.hid.client.motion-event-privileged`, `com.apple.private.hid.client.service-protected`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `allow-softwareupdated`, `application-identifier`, `com.apple.AccessorySensorManager`, `com.apple.CommCenter.fine-grained`, `com.apple.CompanionLink`, `com.apple.DeviceAccess`, `com.apple.DeviceAccess.private`, `com.apple.aonsensed.xpc`, `com.apple.aop.rose.controller.admin`, `com.apple.aop.user-client`, `com.apple.backboardd.launchapplications`, `com.apple.backlight.allowsActivationObservation`, `com.apple.bluetooth.internal`, `com.apple.bluetooth.system`, `com.apple.developer.avfoundation.multitasking-camera-access`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.hardened-process`, `com.apple.duet.activityscheduler.allow`, `com.apple.frontboard.launchapplications`, `com.apple.frontboardservices.display-layout-monitor`, `com.apple.locationd.Proximity.TagManagement`, `com.apple.locationd.accessory_location`, `com.apple.locationd.activity`, `com.apple.locationd.asmanager`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.gnss-extensions`, `com.apple.locationd.harvest.contribute`, `com.apple.locationd.inertialodometry`, `com.apple.locationd.motion_alarms-system-client`, `com.apple.locationd.slv_configurer`, `com.apple.locationd.spectator`, `com.apple.locationd.use-wireless-client-info`, `com.apple.nano.nanoregistry.generalaccess`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.session.se`, `com.apple.private.accessories.showallconnections`, `com.apple.private.avfoundation.capture.allow`, `com.apple.private.avfoundation.capture.hidden-cameras.allow`, `com.apple.private.avfoundation.metadata-cameras.allow`, `com.apple.private.breadboard.privacy.read`, `com.apple.private.corewifi`, `com.apple.private.corewifi.countrycode`, `com.apple.private.externalaccessory.showallaccessories`, `com.apple.private.mediasafetynet.exception.nearbyprecisionfinding`, `com.apple.private.mobilerepair.xpc`, `com.apple.private.ppm.client`, `com.apple.private.privacy.accounting.write`, `com.apple.private.sessionkit.listener`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.runningboard.NearbyInteraction`, `com.apple.security.exception.files.home-relative-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.system-groups`, `com.apple.sharing.DeviceDiscovery`, `com.apple.systemstatus.publisher.domains`, `com.apple.wifi.awdl`, `com.apple.wifi.events.private`, `com.apple.wifi.manager-access`, `com.apple.wirelessproxd-enable-ranging`, `platform-application`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.nearbyd` (daemon): `/System/Library/LaunchDaemons/com.apple.nearbyd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Wibbly Wobbly, Timey Wimey: What's Really Inside Apple's U1 Chip (talk transcript)](https://media.defcon.org/DEF%20CON%2029/DEF%20CON%2029%20video%20and%20slides/DEF%20CON%2029%20video%20and%20slides%20captions/DEF%20CON%2029%20-%20Jiska%20Alexander%20Heinrich%20-%20Wibbly%20Wobbly,%20Timey%20Wimey%20-%20Whats%20Really%20Inside%20Apples%20U1%20Chip.eng.text) (DEF CON, 2021): Researchers explain how it drives the U1 chip and takes part in AirDrop; the transcript does not mention macOS.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss nearbyd

Seen it use too much CPU, or know what is missing here? [Open an issue about nearbyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nearbyd%3A%20&process=nearbyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nearbyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/nearbyd.md)
