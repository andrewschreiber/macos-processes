---
name: "TimeZoneAdminTool"
summary: "Probably the root helper that applies time zone changes for Date & Time settings, including setting it from your location."
summary_basis: inferred
path: "/System/Library/PreferencePanes/DateAndTime.prefPane/Contents/Resources/TimeZone.prefPane/Contents/Resources/TimeZoneAdminTool"
kind: daemon
launchd_labels: ["com.apple.preferences.timezone.admintool"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TimeZoneAdminTool

Probably the root helper that applies time zone changes for Date & Time settings, including setting it from your location.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Date & Time settings, Set time zone automatically using your current location, Location Services |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about TimeZoneAdminTool](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TimeZoneAdminTool%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TimeZoneAdminTool%3A%20&process=TimeZoneAdminTool) |

## What it does

launchd runs it from the TimeZone preference pane bundle as com.apple.preferences.timezone.admintool, with a Mach service of the same name. Its entitlements cover writing admin configuration, reading Location Services status, authorizing apps for location, and access to tzd, the time zone update service; no Apple page describing it was found, so its exact duties are not confirmed.

**History.** A published file list shows the tool at the same path in OS X 10.9.5. In OS X 10.10 the same launchd label ran timezoned, but on macOS 27.3 it belongs to TimeZoneAdminTool.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.TimeZoneAdminTool"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PreferencePanes/DateAndTime.prefPane/Contents/Resources/TimeZone.prefPane/Contents/Resources/TimeZoneAdminTool`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Changing the time zone in Date & Time settings would probably fail. (inferred)

**Supported way to turn it off.** System Settings \> General \> Date & Time \> Set time zone automatically using your current location. This turns off automatic time zone changes. It is not confirmed that it stops this process from running.

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.
- **Mach services:** `com.apple.preferences.timezone.admintool`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.ahp`, `com.apple.locationd.authorizeapplications`, `com.apple.locationd.status`, `com.apple.private.admin.writeconfig`, `com.apple.private.timezoneupdates.tzd.access`

</details>

## launchd jobs

- `com.apple.preferences.timezone.admintool` (daemon): `/System/Library/LaunchDaemons/com.apple.preferences.timezone.admintool.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss TimeZoneAdminTool

Seen it use too much CPU, or know what is missing here? [Open an issue about TimeZoneAdminTool](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TimeZoneAdminTool%3A%20&process=TimeZoneAdminTool) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TimeZoneAdminTool%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/timezoneadmintool.md)
