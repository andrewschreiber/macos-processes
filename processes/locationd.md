---
name: "locationd"
summary: "The daemon behind Location Services: finds the Mac's location and controls which apps, widgets and system services may use it."
summary_basis: documented
path: "/usr/libexec/locationd"
kind: daemon
launchd_labels: ["com.apple.locationd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# locationd

The daemon behind Location Services: finds the Mac's location and controls which apps, widgets and system services may use it.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_locationd |
| Starts | Restarted under conditions, on a schedule |
| Connected with | Location Services in Privacy & Security settings, Find My and Activation Lock, Automatic time zone, Maps, Siri and Spotlight local results, Significant Locations |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about locationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locationd%3A%20&process=locationd) |

## What it does

It runs as the \_locationd user, kept alive by launchd, and locates the Mac mainly from nearby Wi-Fi and Bluetooth signals. It keeps location permissions itself, not in the TCC privacy database, so tccutil does not manage them; CoreLocationAgent shows the prompts.

**History.** The man page is dated November 10, 2016. A macOS 13.5 bug removed control over which apps could use location; macOS 13.5.1 fixed it about three weeks later.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.locationd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/locationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 7.5 MB |
| CPU time, idle desktop | 0.21 s in 30 minutes, 1 s in the first hour after startup |
| Wakeups, idle desktop | 1940 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 5.1 to 5.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.locationd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Apps, daemons and widgets cannot get a location through the system. (inferred)
- Find My and Activation Lock lose the location service they need, as reported for turning Location Services off. ([reported](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/))
- It helps set the time zone and can affect Maps and Spotlight search results. ([reported](https://www.sir-apfelot.de/was-ist-locationd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57335/))

**Supported way to turn it off.** System Settings \> Privacy & Security \> Location Services turns off location access, but is not documented to stop the process.

## Why it gets busy

- Earlier system changes by the discontinued Recording Indicator Utility. On macOS 15.4, users saw locationd above 100% CPU, together with coreaudiod. ([reported](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24))
- An app that uses location may be the cause, especially one installed shortly before. ([reported](https://www.sir-apfelot.de/was-ist-locationd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57335/))

## What you can do

- If you ever used Recording Indicator Utility, undo its change. Its developer says to run: sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.systemstatusd.plist **Risk:** Needs an administrator password. The utility does not support macOS 15.4 or later. ([reported](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24))
- In System Settings \> Privacy & Security \> Location Services, turn off apps one at a time, newest first, and watch whether the load drops. **Risk:** Apps you turn off lose access to Location Services. (inferred)
- Quit locationd in Activity Monitor; launchd restarts it when needed. **Risk:** Problems may continue. The article then suggests restarting the Mac. ([reported](https://www.sir-apfelot.de/was-ist-locationd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-57335/))

## What it can reach

- **Entitlements:** 75, among them protected system storage (3), kernel and hardware (14), Network and iCloud (4). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.StatusKit.local.client-com.apple.locationd`, `com.apple.locationd.desktop.agent`, `com.apple.locationd.desktop.registration`.
- **Network:** Apple says devices with Location Services on periodically send it geotagged locations of nearby Wi-Fi hotspots and cell towers, encrypted. No source found lists the hosts locationd itself contacts.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.ManagedConfiguration`, `com.apple.private.security.storage.containers`, `com.apple.private.security.storage.locationd`

**Kernel and hardware:** `com.apple.aop.hid-device.user-client`, `com.apple.aop.hid-driver.hid-service.cma`, `com.apple.aop.hid-driver.user-client`, `com.apple.developer.driverkit.administrator`, `com.apple.developer.driverkit.userclient-access`, `com.apple.hid.manager.user-access-protected`, `com.apple.hid.system.fast-path-motion-event-privileged`, `com.apple.private.driverkit.driver-access`, `com.apple.private.hid.client.event-dispatch`, `com.apple.private.hid.client.event-monitor`, `com.apple.private.hid.client.motion-event-privileged`, `com.apple.private.hid.client.service-protected`, `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.icloud.searchpartyd.advertisementcache.access`, `com.apple.icloud.searchpartyd.advertisementcache.write`, `com.apple.icloud.searchpartyd.finderstatemanager.access`, `com.apple.private.networkextension.configuration`

**Other:** `com.apple.CompanionLink`, `com.apple.CoreLocation.PrivateMode`, `com.apple.CoreRoutine.LocationOfInterest`, `com.apple.CoreRoutine.Visit`, `com.apple.StatusKit.client`, `com.apple.bluetooth.system`, `com.apple.bluetoothd.can-use-adv-buffers`, `com.apple.countryd.contribute`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.geoservices.geoip`, `com.apple.location.tilesservice.downloads`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.emergencyplace_inference`, `com.apple.locationd.integritycheck`, `com.apple.locationd.mock_testing`, `com.apple.locationd.place_inference`, `com.apple.locationd.simulation`, `com.apple.locationd.spectator`, `com.apple.locationd.status`, `com.apple.private.AuthorizationServices`, `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.admin.writeconfig`, `com.apple.private.biome.client-identifier`, `com.apple.private.biome.read-only`, `com.apple.private.biome.read-write`, `com.apple.private.eligibilityd.setInput`, `com.apple.private.launchservices.entitledtoaccessothersessions`, `com.apple.private.security.daemon-container`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.rapport.Client`, `com.apple.rapport.StatusUpdates`, `com.apple.rapport.people`, `com.apple.runningboard.assertions.location`, `com.apple.runningboard.process-state`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.system-container`, `com.apple.systemstatus.publisher.domains`, `com.apple.timed`, `com.apple.timed.sources`, `com.apple.wifi.events`, `com.apple.wifi.events.private`, `com.apple.wifi.priority.id`, `com.apple.wifi.priority.internal`, `com.apple.wifi.scan`, `com.apple.wifi.set_power`, `com.apple.wirelessproxd-object-discovery`, `com.apple.wlan.authentication`

</details>

## Files

- `/var/db/locationd`: Protected data folder. Clearing it would affect system services, including Find My and Activation Lock. ([source](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/))
- `/var/db/locationd/clients.plist`: Lists software that could use location. Authorized is true for entries with access; Hide marks items Settings does not show. ([source](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/))
- `/var/db/locationd/Library/Preferences/ByHost/com.apple.locationd`: Preference domain holding LocationServicesEnabled, the main on/off value. CIS audits refer to it. ([source](https://www.tenable.com/audits/items/CIS_Apple_macOS_26_Tahoe_v1.1.0_L2.audit:e1e2af1c6c7d2ee38eafd9285a2c9e94))

## Management profile keys

- `SkipSetupItems (com.apple.SetupAssistant.managed)`: Can hide the Location Services pane in Setup Assistant. A skipped pane gets the more private setting. Users can change it later unless management restricts it. ([source](https://support.apple.com/guide/deployment/depdeff4a547/web))

## launchd jobs

- `com.apple.locationd` (daemon): `/System/Library/LaunchDaemons/com.apple.locationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [MDM Support for Enabling Location Services on Managed Macs](https://developer.apple.com/forums/thread/831690) (Apple Developer Forums, 2026-06): Apple staff explain why device management cannot turn Location Services on, and what admins can use instead.
2. [CoreLocation never obtains a location fix (knownCount=0, AlsWifi=unknown) on MacBook Air M4](https://developer.apple.com/forums/thread/835894) (Apple Developer Forums, 2026-06): Log values from a Mac that scans Wi-Fi but never gets a location; no fix posted.
3. [Very high CPU usage after upgrading to 15.4 when idle](https://github.com/cormiertyshawn895/RecordingIndicatorUtility/issues/24) (GitHub, 2025-04-02): Several users report the same load; the developer explains the cause and gives a fix.
4. [What Location Services do in macOS](https://eclecticlight.co/2026/06/01/what-location-services-do-in-macos/) (The Eclectic Light Company, 2026-06-01): Explains the parts of Location Services, the macOS 13.5 bug, and why location fails in Apple silicon virtual machines.
5. [Managing access to location information](https://eclecticlight.co/2025/03/07/managing-access-to-location-information/) (The Eclectic Light Company, 2025-03-07): Shows how to read clients.plist and why location permissions have no simple reset.

## Not known yet

- How to tell normal work from a problem

## Discuss locationd

Seen it use too much CPU, or know what is missing here? [Open an issue about locationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=locationd%3A%20&process=locationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22locationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/locationd.md)
