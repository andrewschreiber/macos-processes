---
name: "tznotify"
summary: "Notifies you that updated time zone information is available and asks you to restart the Mac to apply it."
summary_basis: reported
path: "/usr/libexec/tznotify"
kind: agent
launchd_labels: ["com.apple.timezoneupdates.tznotify"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tznotify

Notifies you that updated time zone information is available and asks you to restart the Mac to apply it.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Updated Time Zone Information Available notification, Date & Time settings, Time zone and daylight saving rule updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 27) |
| Discuss | [GitHub issues about tznotify](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tznotify%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tznotify%3A%20&process=tznotify) |

## What it does

The Apple Wiki says it alerts the user when the Mac's current time zone is on the alert list of the version being installed. On this Mac, it is a launchd agent that runs as the logged-in user and registers a user notification service for com.apple.TimeZoneUpdates.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TimeZoneUpdates.tznotify"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tznotify`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The restart prompt would probably not appear. A separate daemon, tzd, downloads and installs the data. ([inferred](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate), not rechecked)

## Why it gets busy

**Normal or not?** An \\"Updated Time Zone Information Available\\" message is expected after time zone rules change. MacReports says it is not caused by a virus and typically stays away after a restart until another update is released.

## What you can do

- If the message appears, connect the Mac to the internet, then restart it to install the new time zone definitions. **Risk:** Closes open apps; save your work first. ([reported](https://macreports.com/updated-time-zone-information-available-fix/))

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.TimeZoneUpdates.tznotify`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.chronoservices`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.ts.springboard-services`

</details>

## Files

- `/var/db/timezone/tz`: Holds time zone data from over-the-air updates, one folder per version. ([source](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/JEGCF7JQGVGAHH7EDMUXHLLDAU7SXFPQ/))

## launchd jobs

- `com.apple.timezoneupdates.tznotify` (agent): `/System/Library/LaunchAgents/com.apple.timezoneupdates.tznotify.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.MobileAsset.TimeZoneUpdate](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate) (The Apple Wiki): Names tznotify and explains the update asset, the alert list and the tzd daemon.
2. [Apple Sends Overnight Time Zone Fix to Canadian iPhones. Here's Why](https://www.iphoneincanada.ca/2026/05/27/apple-iphone-time-zone-update-canada/) (iPhone in Canada, 2026-05-27): A recent rule change in Canada that triggered the prompt; mostly about iPhone.
3. [Updated Time Zone Information Available, Fix](https://macreports.com/updated-time-zone-information-available-fix/) (macReports, 2022-08-26): Explains the message, why time zone rules change and how to install the update.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss tznotify

Seen it use too much CPU, or know what is missing here? [Open an issue about tznotify](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tznotify%3A%20&process=tznotify) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tznotify%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tznotify.md)
