---
name: "routined"
summary: "Learns the places a user regularly visits and predicts future visits, in the background for each logged-in user."
summary_basis: documented
path: "/usr/libexec/routined"
kind: agent
launchd_labels: ["com.apple.routined"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# routined

Learns the places a user regularly visits and predicts future visits, in the background for each logged-in user.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Significant locations & routes, Location Services, Maps, Calendar, Reminders |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about routined](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22routined%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=routined%3A%20&process=routined) |

## What it does

Apple's man page says it has no configuration and users should not run it manually. Its launchd job starts at load and offers services for events, registration, safety monitoring, and local and cloud stores.

**History.** The macOS 27.3 man page is dated November 2, 2016.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.routined"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/routined`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.54 s in the first hour after startup |
| Wakeups, idle desktop | 9 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Maps, Calendar and Reminders suggestions based on significant places and routes. ([inferred](https://support.apple.com/guide/platform-support/sup009b44940))
- Probably parked car notices from Maps. The process holds a Maps entitlement for a parked car bulletin. (inferred)

**Supported way to turn it off.** System Settings \> Privacy & Security \> Location Services \> System Services \> Details \> Significant locations & routes. This turns off the learning feature. No source says that the process itself stops.

## What you can do

- For repeated "routined quit unexpectedly" messages, try turning Location Services off in System Settings \> Privacy & Security. One user on macOS 12.7.6 reported that the crash window then stopped. **Risk:** Apps and system services lose access to the Mac's location. One user's report, from an older macOS. ([reported](https://forums.macrumors.com/threads/routined-crashing-after-12-7-6-update.2438878/), not rechecked)
- To remove learned places, open Location Services, click Details next to System Services, open the Significant locations details, then choose Clear History. **Risk:** Removes all identified locations. Apple does not present this as a fix for crashes or CPU use. ([documented](https://support.apple.com/guide/platform-support/sup009b44940))

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, calendars, `kTCCServiceLiverpool`, `kTCCServiceMotion`.
- **Entitlements:** 71, among them private user data (6), protected system storage (2), credentials and keys (1), kernel and hardware (2), Network and iCloud (14). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.routined.event`, `com.apple.routined.internal`, `com.apple.routined.registration`.
- **Network:** Probably iCloud (CloudKit) and Apple's push service, to share learned places between a user's devices, inferred from its entitlements and cloud store service. No source lists the actual hosts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.calendar.allow-suggestions`, `com.apple.private.contacts`, `com.apple.private.tcc.allow`, `com.apple.security.personal-information.addressbook`, `com.apple.security.personal-information.calendars`, `com.apple.security.personal-information.location`

**Protected system storage:** `com.apple.rootless.storage.CoreRoutine`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Credentials and keys:** `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`, `com.apple.security.temporary-exception.iokit-user-client-class`

**Network and iCloud:** `aps-connection-initiate`, `com.apple.developer.aps-environment`, `com.apple.developer.icloud-container-environment`, `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services`, `com.apple.private.aps-connection-initiate`, `com.apple.private.cloudkit.buddyAccess`, `com.apple.private.cloudkit.serviceNameForContainerMap`, `com.apple.private.cloudkit.setEnvironment`, `com.apple.private.cloudkit.spi`, `com.apple.private.cloudkit.systemService`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`, `com.apple.security.network.client`

**Other:** `CKSharingSupported`, `com.apple.CoreRoutine.MapItemService`, `com.apple.MapsSupport.ParkedCarBulletin`, `com.apple.TapToRadarKit.service-access`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.aned.private.allow`, `com.apple.aonsensed.xpc`, `com.apple.application-identifier`, `com.apple.coreduetd.allow`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.developer.extension-host.widget-extension`, `com.apple.developer.hardened-process`, `com.apple.geoservices.navigation_info`, `com.apple.locationd.activity`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.effective_bundle`, `com.apple.locationd.harvest.contribute`, `com.apple.locationd.private_info`, `com.apple.locationd.routine`, `com.apple.locationd.spectator`, `com.apple.locationd.status`, `com.apple.locationd.time_zone`, `com.apple.maps.model-access`, `com.apple.perceptiond.access`, `com.apple.perceptiond.context`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.biome.read-only`, `com.apple.private.coreservices.canmaplsdatabase`, `com.apple.private.get-system-corpse`, `com.apple.private.spindump.generatespindump`, `com.apple.private.sqlite.sqlite-encryption`, `com.apple.private.ubiquity-additional-kvstore-identifiers`, `com.apple.proactive.PersonalizationPortrait.Connections`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.security.app-sandbox`, `com.apple.security.exception.shared-preference.read-write`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-only`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.sbpl`, `com.apple.security.temporary-exception.shared-preference.read-only`, `com.apple.timed`, `com.apple.trial.client`, `com.apple.wifi.manager-access`

</details>

## Files

- `~/Library/Containers/com.apple.routined`: Folder named in a user report on macOS 12.7.6. Its contents are not described, and the location is not confirmed for current macOS. ([source](https://forums.macrumors.com/threads/routined-crashing-after-12-7-6-update.2438878/))
- `~/Library/Preferences/com.apple.routined/`: Encrypted store of significant locations, according to one forensic reference that gives no macOS version. No second source confirms it. ([source](https://kb-macfor-io.pages.dev/docs/user-activity/location-services))

## launchd jobs

- `com.apple.routined` (agent): `/System/Library/LaunchAgents/com.apple.routined.plist`

## Security history

- [CVE-2025-24102](https://support.apple.com/en-us/122068), fixed in macOS Sequoia 15.3: An app may be able to determine a user's current location. Apple names the component CoreRoutine, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Routined crashing after 12.7.6 update](https://forums.macrumors.com/threads/routined-crashing-after-12-7-6-update.2438878/) (MacRumors Forums, 2024): Several users discuss repeated crashes on Monterey, with mixed results from workarounds.
2. [Routined has quit unexepectedly](https://web.archive.org/web/20261116092311/https://discussions.apple.com/thread/255751232) (Apple Community, archived copy): Users discuss repeated crash notices and possible causes, none confirmed.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem

## Discuss routined

Seen it use too much CPU, or know what is missing here? [Open an issue about routined](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=routined%3A%20&process=routined) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22routined%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/routined.md)
