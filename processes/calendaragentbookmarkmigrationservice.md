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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Calendar |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about CalendarAgentBookmarkMigrationService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarAgentBookmarkMigrationService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarAgentBookmarkMigrationService%3A%20&process=CalendarAgentBookmarkMigrationService) |

## What it does

This per-user launchd agent in Apple's private CalendarMigration framework offers one Mach service under its own name and runs in the app sandbox with access to calendar data. Its code signing identifier is com.apple.CalendarAgent, which security tools may show instead of the file name, and Apple's man page says it has no configuration options and should not be run manually.

**History.** Its man page is dated July 17, 2022.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CalendarAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CalendarMigration.framework/Resources/CalendarAgentBookmarkMigrationService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Bookmarks saved by the older agent would probably not carry over after a macOS update. (inferred)

## Why it gets busy

- A user's first login after updating from an older macOS build. ([documented](https://keith.github.io/xcode-man-pages/CalendarAgentBookmarkMigrationService.8.html))

## What it can reach

- **Entitlements:** 7, among them private user data (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.calendar.CalendarAgentBookmarkMigrationService`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow.overridable`, `com.apple.security.personal-information.calendars`

**Other:** `application-identifier`, `com.apple.security.app-sandbox`, `com.apple.security.files.bookmarks.app-scope`, `com.apple.security.files.bookmarks.document-scope`, `com.apple.security.temporary-exception.files.home-relative-path.read-write`

</details>

## launchd jobs

- `com.apple.calendar.CalendarAgentBookmarkMigrationService` (agent): `/System/Library/LaunchAgents/com.apple.calendar.CalendarAgentBookmarkMigrationService.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss CalendarAgentBookmarkMigrationService

Seen it use too much CPU, or know what is missing here? [Open an issue about CalendarAgentBookmarkMigrationService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CalendarAgentBookmarkMigrationService%3A%20&process=CalendarAgentBookmarkMigrationService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CalendarAgentBookmarkMigrationService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/calendaragentbookmarkmigrationservice.md)
