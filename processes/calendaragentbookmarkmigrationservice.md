---
name: "CalendarAgentBookmarkMigrationService"
summary: "Moves saved file bookmarks from an older Calendar background agent to its replacement at first login after a macOS update."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/CalendarMigration.framework/Resources/CalendarAgentBookmarkMigrationService"
kind: agent
launchd_labels: ["com.apple.calendar.CalendarAgentBookmarkMigrationService"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CalendarAgentBookmarkMigrationService

Moves saved file bookmarks from an older Calendar background agent to its replacement at first login after a macOS update.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/calendaragentbookmarkmigrationservice)

## Why it gets busy

- A user's first login after updating from an older macOS build. ([keith.github.io](https://keith.github.io/xcode-man-pages/CalendarAgentBookmarkMigrationService.8.html), documented)

## Is CalendarAgentBookmarkMigrationService a virus?

The genuine CalendarAgentBookmarkMigrationService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CalendarAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CalendarMigration.framework/Resources/CalendarAgentBookmarkMigrationService`.

## Can I disable CalendarAgentBookmarkMigrationService?

- Bookmarks saved by the older agent would probably not carry over after a macOS update. (inferred)

## What does CalendarAgentBookmarkMigrationService do?

This per-user launchd agent in Apple's private CalendarMigration framework offers one Mach service under its own name and runs in the app sandbox with access to calendar data. Its code signing identifier is com.apple.CalendarAgent, which security tools may show instead of the file name, and Apple's man page says it has no configuration options and should not be run manually.

**Starts.** On demand.

**Connected with.** Calendar.

**History.** Its man page is dated July 17, 2022.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 7, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.calendar.CalendarAgentBookmarkMigrationService`.

<details><summary>All 7 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow.overridable`
- `com.apple.security.personal-information.calendars`

**Other**

- `application-identifier`
- `com.apple.security.app-sandbox`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.files.bookmarks.document-scope`
- `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## launchd jobs

- `com.apple.calendar.CalendarAgentBookmarkMigrationService` (agent): `/System/Library/LaunchAgents/com.apple.calendar.CalendarAgentBookmarkMigrationService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CalendarAgentBookmarkMigrationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarAgentBookmarkMigrationService%3A%20&process=CalendarAgentBookmarkMigrationService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarAgentBookmarkMigrationService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
