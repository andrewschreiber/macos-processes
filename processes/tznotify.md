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

macOS 13 to 27 · Seen in a VM, not yet on a Mac · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/tznotify)

## Normal or not?

An \\"Updated Time Zone Information Available\\" message is expected after time zone rules change. MacReports says it is not caused by a virus and typically stays away after a restart until another update is released.

## What you can do

- If the message appears, connect the Mac to the internet, then restart it to install the new time zone definitions. **Risk:** Closes open apps; save your work first. ([macreports.com](https://macreports.com/updated-time-zone-information-available-fix/), reported)

## Is tznotify a virus?

The genuine tznotify is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.TimeZoneUpdates.tznotify"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tznotify`.

## Can I disable tznotify?

- The restart prompt would probably not appear. A separate daemon, tzd, downloads and installs the data. ([theapplewiki.com](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate), inferred, not rechecked)

## What does tznotify do?

The Apple Wiki says it alerts the user when the Mac's current time zone is on the alert list of the version being installed. On this Mac, it is a launchd agent that runs as the logged-in user and registers a user notification service for com.apple.TimeZoneUpdates.

**Starts.** On demand.

**Connected with.** Updated Time Zone Information Available notification, Date & Time settings, Time zone and daylight saving rule updates.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen in a VM, not yet on a Mac (VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyAppData`.
- **Entitlements:** 5, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.usernotifications.delegate.com.apple.TimeZoneUpdates.tznotify`.

<details><summary>All 5 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.chronoservices`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.ts.springboard-services`

</details>

## Files

- `/var/db/timezone/tz`: Holds time zone data from over-the-air updates, one folder per version. ([source](https://lists.iana.org/hyperkitty/list/tz@iana.org/message/JEGCF7JQGVGAHH7EDMUXHLLDAU7SXFPQ/))

## launchd jobs

- `com.apple.timezoneupdates.tznotify` (agent): `/System/Library/LaunchAgents/com.apple.timezoneupdates.tznotify.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [com.apple.MobileAsset.TimeZoneUpdate](https://theapplewiki.com/wiki/Com.apple.MobileAsset.TimeZoneUpdate) (The Apple Wiki): Names tznotify and explains the update asset, the alert list and the tzd daemon.
2. [Apple Sends Overnight Time Zone Fix to Canadian iPhones. Here's Why](https://www.iphoneincanada.ca/2026/05/27/apple-iphone-time-zone-update-canada/) (iPhone in Canada, 2026-05-27): A recent rule change in Canada that triggered the prompt; mostly about iPhone.
3. [Updated Time Zone Information Available, Fix](https://macreports.com/updated-time-zone-information-available-fix/) (macReports, 2022-08-26): Explains the message, why time zone rules change and how to install the update.

## What is missing

Why it gets busy, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about tznotify](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tznotify%3A%20&process=tznotify) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tznotify%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
