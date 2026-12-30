---
name: "mapspushd"
summary: "Apple Maps helper that shows notifications and manages access to Maps data such as preferences, recent items and favorites."
summary_basis: documented
path: "/System/Library/CoreServices/mapspushd"
kind: agent
launchd_labels: ["com.apple.Maps.mapspushd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mapspushd

Apple Maps helper that shows notifications and manages access to Maps data such as preferences, recent items and favorites.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mapspushd)

## Why is mapspushd using so much CPU?

- On macOS 13.4, one user saw it use 80 to 90% CPU on several Macs. The same user said the problem seemed resolved after updating to macOS 13.5. ([discussions.apple.com](https://web.archive.org/web/20261116232856/https://discussions.apple.com/thread/254901512), reported, not rechecked)
- Opening Maps starts the process if it was not running. ([discussions.apple.com](https://web.archive.org/web/20261116232856/https://discussions.apple.com/thread/254901512), reported, not rechecked)

## What you can do

- If it uses high CPU on macOS 13.4, update to macOS 13.5 or later. The user who reported the problem said it seemed resolved after that update. **Risk:** One user's report, cause unexplained; may not help in every case. ([discussions.apple.com](https://web.archive.org/web/20261116232856/https://discussions.apple.com/thread/254901512), reported, not rechecked)
- Quit Maps, then quit mapspushd in Activity Monitor. One user said it usually stayed away until Maps was reopened. **Risk:** Temporary; may interrupt Maps notifications and data updates. ([discussions.apple.com](https://web.archive.org/web/20261116232856/https://discussions.apple.com/thread/254901512), reported, not rechecked)

## Is mapspushd a virus?

The genuine mapspushd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.Maps.mapspushd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/mapspushd`.

## Can I disable mapspushd?

- Maps notifications, such as Report an Issue status updates, would probably stop. ([keith.github.io](https://keith.github.io/xcode-man-pages/mapspushd.8.html), inferred)
- Maps would probably have trouble with preferences, recent items or favorites. ([keith.github.io](https://keith.github.io/xcode-man-pages/mapspushd.8.html), inferred)
- Shared ETA messages would probably not be handled, because its launchd job registers a wake service for them. (inferred)

**Supported way to turn it off.** To turn off Maps notifications only: System Settings \> Notifications \> Maps, then turn off "Allow notifications". No source says that this stops the process.

## What does mapspushd do?

Apple's man page calls it the Maps application services daemon, doing auxiliary work for Maps and related system services. It runs as a launchd agent for the logged-in user, and its job also registers services named for iCloud and shared trips.

**Starts.** On demand.

**Connected with.** Maps app, Maps notifications, Maps favorites and recent items, Report an Issue in Maps, Shared ETA in Maps.

**History.** A user described it on OS X 10.10.3 in 2015; its man page is dated August 2017.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 58, among them private user data (3), protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (7). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.Maps.mapspushd`, `com.apple.Maps.mapspushd.geoservices`, `com.apple.Maps.mapspushd.icloud`.
- **Network:** Its entitlements allow outgoing connections, Apple push notifications, Apple's device messaging service (IDS) and iCloud key-value storage, probably for Maps notifications, shared trips and synced data. A user on OS X 10.10.3 reported firewall alerts about it contacting various web servers.

<details><summary>All 58 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow.overridable`
- `com.apple.private.tcc.kill-on-assumed-identity-authorization-change`
- `com.apple.security.ts.addressbook`

**Protected system storage**

- `com.apple.private.security.storage.MapsSync`

**Credentials and keys**

- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `aps-connection-initiate`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.ids.messaging`
- `com.apple.private.ids.messaging.urgent-priority`
- `com.apple.private.ids.session`
- `com.apple.private.network.socket-delegate`
- `com.apple.security.network.client`

**Other**

- `application-identifier`
- `com.apple.CoreRoutine.VehicleLocation`
- `com.apple.developer.hardened-process`
- `com.apple.developer.ubiquity-kvstore-identifier`
- `com.apple.geoservices.manifestrequesttoken`
- `com.apple.geoservices.navigation_info`
- `com.apple.geoservices.offline.metadata`
- `com.apple.geoservices.setanydefault`
- `com.apple.geoservices.utility`
- `com.apple.itunesstored.private`
- `com.apple.locationd.effective_bundle`
- `com.apple.locationd.spectator`
- `com.apple.locationd.usage_oracle`
- `com.apple.maps.ipc-access`
- `com.apple.maps.virtualgarage.vehicles`
- `com.apple.mobileactivationd.spi`
- `com.apple.nano.nanoregistry.generalaccess`
- `com.apple.navigation.spi`
- `com.apple.private.MobileContainerManager.delete`
- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.accounts.allaccounts`
- `com.apple.private.attribution.implicitly-assumed-identity`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.familycircle`
- `com.apple.private.iaaccounts`
- `com.apple.private.imcore.imagent`
- `com.apple.private.imcore.spi.database-access`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.process-info`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.exception.shared-preference.read-write`
- `com.apple.security.ts.application-group-support`
- `com.apple.security.ts.geoservices`
- `com.apple.security.ts.location-services`
- `com.apple.security.ts.tmpdir`
- `com.apple.usermanagerd.persona.fetch`
- `platform-application`

</details>

## launchd jobs

- `com.apple.Maps.mapspushd` (agent): `/System/Library/LaunchAgents/com.apple.Maps.pushdaemon.plist`

## Security history

- [CVE-2025-30470](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to read sensitive location information. Apple's entry names Maps, not mapspushd. Apple names the component Maps, not this process.

## Discussion elsewhere

1. [mapspushd eating CPU time](https://web.archive.org/web/20261116232856/https://discussions.apple.com/thread/254901512) (Apple Community, 2023, archived copy): A user's account of high CPU on several Macs with macOS 13.4, and the change after 13.5.
2. [Why is the core service "mapspushd" contacting various (web)adresses? What's that service for?](https://web.archive.org/web/20261119140114/https://discussions.apple.com/thread/7025815) (Apple Community, 2015, archived copy): A firewall user asks about its connections and looks at Location Services as a possible cause.

## What is missing

How to tell normal work from a problem, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mapspushd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mapspushd%3A%20&process=mapspushd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mapspushd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
