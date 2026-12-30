---
name: "tzd"
summary: "Downloads and installs updates to the Mac's time zone and daylight saving rules, separately from macOS updates."
summary_basis: reported
path: "/usr/libexec/tzd"
kind: daemon
launchd_labels: ["com.apple.timezoneupdates.tzd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tzd

Downloads and installs updates to the Mac's time zone and daylight saving rules, separately from macOS updates.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Time zone and daylight saving rules, "Updated Time Zone Information Available" message, Apple Watch time zone data |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about tzd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tzd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tzd%3A%20&process=tzd) |

## What it does

The Apple Wiki says tzd fetches the com.apple.MobileAsset.TimeZoneUpdate asset, which holds compiled zone files and time zone data for ICU, the system's language and region library. If an update changes the zone you use, a restart is needed before it applies. The wiki also suggests that tzd tells a paired Apple Watch about new data. The job runs as root, is kept alive by launchd, and has entitlements for Apple's private device messaging and for protected time zone storage.

**History.** Mac users on the tz mailing list reported time zone data arriving outside macOS updates by February 2021. No source found says when tzd first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tzd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tzd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The Mac would probably miss rule changes sent between macOS updates, so local times could be wrong where rules changed. (inferred)
- This Mac would probably not tell a paired Apple Watch about new time zone data. (inferred)

## Why it gets busy

- Apple publishes new time zone data, and tzd downloads and installs it. ([reported](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate), not rechecked)

**Normal or not?** After a rule change, a message that updated time zone information is available and asks for a restart is expected, and not a sign of a virus, according to MacReports.

## What you can do

- If the Mac says updated time zone information is available, connect to the internet and restart to install it. **Risk:** None named by the source. Save open work first. ([reported](https://macreports.com/updated-time-zone-information-available-fix/))
- To see which data versions have arrived, list /var/db/timezone/tz in Terminal. Folder names such as 2026b.1.0 show the version. **Risk:** None from listing. Do not edit or delete the contents. ([reported](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/4RFRUB3HUBVTLMSD7LEES6TUNP4BLDYY/))

## What it can reach

- **Entitlements:** 5, among them protected system storage (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.private.alloy.timezonesync-idswake`, `com.apple.timezoneupdates.tzd.server`, `com.apple.usernotifications.delegate.com.apple.TimeZoneUpdates.tzd`.
- **Network:** Gets data through MobileAsset, Apple's system for downloading system data. Its entitlements and Mach services also point to Apple's private device messaging service (IDS) for time zone sync, probably with a paired Apple Watch.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.timezone`

**Network and iCloud:** `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.urgent-priority`

**Other:** `com.apple.private.assets.accessible-asset-types`, `platform-application`

</details>

## Files

- `/var/db/timezone/tz`: Downloaded time zone databases, one folder per version, such as 2026b.1.0. Several can be present at once. ([source](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/4RFRUB3HUBVTLMSD7LEES6TUNP4BLDYY/))
- `/usr/share/zoneinfo`: The system's time zone files, which can point at a downloaded update. ([source](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/JEGCF7JQGVGAHH7EDMUXHLLDAU7SXFPQ/))

## launchd jobs

- `com.apple.timezoneupdates.tzd` (daemon): `/System/Library/LaunchDaemons/com.apple.timezoneupdates.tzd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[tz\] Re: New Apple time zone data for Canada?](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/4RFRUB3HUBVTLMSD7LEES6TUNP4BLDYY/) (IANA tz mailing list, 2026-05-31): Compares two downloaded data versions on macOS 26.5 and shows how long one rule change took to arrive.
2. [com.apple.MobileAsset.TimeZoneUpdate](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate) (The Apple Wiki): Describes the update asset, its contents, its version numbers and the separate restart notice agent.
3. [\[tz\] macOS implements Links with file copies?](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/JEGCF7JQGVGAHH7EDMUXHLLDAU7SXFPQ/) (IANA tz mailing list, 2021-02-13): Discusses how a Mac stores downloaded updates and why hard links are missing.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss tzd

Seen it use too much CPU, or know what is missing here? [Open an issue about tzd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tzd%3A%20&process=tzd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tzd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tzd.md)
