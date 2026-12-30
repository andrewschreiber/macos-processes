---
name: "com.apple.geod"
summary: "Fetches and caches Apple Maps data, such as map tiles, for Maps and other apps that show Apple maps."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/GeoServices.framework/Versions/A/XPCServices/com.apple.geod.xpc/Contents/MacOS/com.apple.geod"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.geod

Fetches and caches Apple Maps data, such as map tiles, for Maps and other apps that show Apple maps.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_locationd, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Maps, Apps that show Apple maps through MapKit, Place search, directions and traffic in Maps, Satellite, Flyover and Look Around views |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.geod](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.geod%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.geod%3A%20&process=com.apple.geod) |

## What it does

This sandboxed XPC service in Apple's private GeoServices framework ties it to networking, caching and authentication, according to published research on Apple's 3D maps. It is separate from locationd, which does the main work of finding the Mac's location, and Apple has no man page for it.

**History.** Users discussed it in 2014 in threads about blank maps on OS X Mavericks. Research notes say com.apple.GEO.plist held the last resource manifest URL before macOS Catalina.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.geod"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/GeoServices.framework/Versions/A/XPCServices/com.apple.geod.xpc/Contents/MacOS/com.apple.geod`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 18 MB in 2 copies |
| CPU time, idle desktop | 0.08 s in 30 minutes, 1.44 s in the first hour after startup |
| Wakeups, idle desktop | 324 in 30 minutes |
| Memory, login screen | 5.1 to 5.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Maps and other apps that use Apple maps may not load them. ([reported](https://bytetally.app/en/process/geod/))
- Place search, routes, arrival times and traffic can also be affected. ([reported](https://bytetally.app/en/process/geod/))

## Why it gets busy

- Opening, moving or zooming a map, which can request new tiles. ([reported](https://bytetally.app/en/process/geod/))
- Satellite, 3D, Flyover and Look Around views, which download far more than searches or directions. ([reported](https://bytetally.app/en/process/geod/))
- One macOS 10.15 user saw several GB of traffic in a couple of hours with Location Services off. We found no confirmed cause. ([reported](https://web.archive.org/web/20261116200448/https://discussions.apple.com/thread/253100720), not rechecked)

**Normal or not?** Apple publishes no traffic baseline. One guide suggests checking whether spikes match map movement, imagery views or route requests. Older threads describe it as \\"not responding\\" in Activity Monitor, in some cases with no visible effect.

## What you can do

- If Maps stays blank, quit com.apple.geod in Activity Monitor, then reopen Maps. A user reported that this worked on OS X El Capitan. **Risk:** Apps showing a map may lose map data until the service restarts. The report is old and may not apply to current macOS. ([reported](https://web.archive.org/web/20261116233012/https://discussions.apple.com/thread/7900701), not rechecked)
- If maps are still blank, quit Maps, move the MapTiles cache folder out of the com.apple.geod container, then open Maps. Users reported that clearing this cache worked on OS X Mavericks. **Risk:** Tiles must download again. The reports date from 2014, and the folder may have moved in current macOS. Keep the moved copy until Maps works. ([reported](https://web.archive.org/web/20261116205010/https://discussions.apple.com/thread/5490350), not rechecked)

## What it can reach

- **Entitlements:** 17, among them private user data (1), protected system storage (1), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** It connects to Apple's map servers, and possibly content delivery networks, for tiles, imagery, search and routes. A developer forum thread shows tile requests to a gspe19 host under ls.apple.com. We found no complete host list from Apple.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.locationd`

**Network and iCloud:** `com.apple.private.network.delegation-whitelist`, `com.apple.private.network.socket-delegate`, `com.apple.security.network.client`

**Other:** `com.apple.Maps.mapspushd.geod`, `com.apple.application-identifier`, `com.apple.locationd.effective_bundle`, `com.apple.private.accounts.allaccounts`, `com.apple.private.assets.accessible-asset-types`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.files.absolute-path.read-only`, `com.apple.security.temporary-exception.files.absolute-path.read-write`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`, `com.apple.timed`

</details>

## Files

- `~/Library/Containers/com.apple.geod/Data/Library/Caches/com.apple.geod/MapTiles/MapTiles.sqlitedb`: Map tile cache. Path from research around macOS Catalina; not confirmed on macOS 27. ([source](https://github.com/retroplasma/flyover-reverse-engineering))
- `~/Library/Containers/com.apple.geod/Data/Library/Caches/com.apple.geod/GEOConfigStore.db`: Holds the last resource manifest URL. Same source and limit. ([source](https://github.com/retroplasma/flyover-reverse-engineering))
- `~/Library/Preferences/com.apple.GEO.plist`: Held the last resource manifest URL before macOS Catalina. ([source](https://github.com/retroplasma/flyover-reverse-engineering))

## Security history

- [CVE-2026-28870](https://support.apple.com/en-us/126794), fixed in macOS Tahoe 26.4: An app may be able to access sensitive user data. Apple names the component GeoServices, not this process.
- [CVE-2023-32392](https://support.apple.com/en-us/106333), fixed in macOS Ventura 13.4: An app may be able to read sensitive location information. Apple names the component GeoServices, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.geod: Apple Maps Network Activity](https://bytetally.app/en/process/geod/) (ByteTally, 2026-08-08): Explains which map actions cause traffic, by the maker of a network monitoring app.
2. [Reversing Apple's 3D satellite mode](https://github.com/retroplasma/flyover-reverse-engineering) (GitHub): Technical notes on GeoServices, its macOS files and map data addressing.
3. [com.apple.geod has second highest bandwidth usage in Activity Monitor, but Location Services are OFF](https://web.archive.org/web/20261116200448/https://discussions.apple.com/thread/253100720) (Apple Community, archived copy): User report of several GB of traffic on macOS 10.15 with Location Services off.
4. [com.apple.geod process is not responding](https://web.archive.org/web/20261116233216/https://discussions.apple.com/thread/6603411) (Apple Community, archived copy): Long thread of users who saw it marked as not responding.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss com.apple.geod

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.geod](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.geod%3A%20&process=com.apple.geod) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.geod%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.geod.md)
