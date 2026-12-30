---
name: "uncd"
summary: "Probably receives background programs' requests for simple alert dialogs, sent through Apple's CFUserNotification code, and passes them on for display."
summary_basis: inferred
path: "/System/Library/CoreServices/uncd"
kind: daemon
launchd_labels: ["com.apple.UserNotificationCenter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# uncd

Probably receives background programs' requests for simple alert dialogs, sent through Apple's CFUserNotification code, and passes them on for display.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Alert dialogs shown by background programs through CFUserNotification |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about uncd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uncd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uncd%3A%20&process=uncd) |

## What it does

launchd runs uncd as root under the job com.apple.UserNotificationCenter, which provides the Mach service com.apple.UNCUserNotification. Apple's published CoreFoundation source sends CFUserNotification requests to a service with that name on macOS, but how uncd then handles them is not documented.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.uncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/uncd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Programs that use CFUserNotification probably cannot show alerts; in Apple's published source, a failed service lookup returns an error and the request is not sent. ([inferred](https://raw.githubusercontent.com/apple-oss-distributions/CF/main/CFUserNotification.c))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.UNCUserNotification`.

## launchd jobs

- `com.apple.UserNotificationCenter` (daemon): `/System/Library/LaunchDaemons/com.apple.UserNotificationCenter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [CFUserNotification.c](https://raw.githubusercontent.com/apple-oss-distributions/CF/main/CFUserNotification.c) (Apple open source on GitHub): Shows how programs send alert requests to uncd's service, without naming uncd.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss uncd

Seen it use too much CPU, or know what is missing here? [Open an issue about uncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uncd%3A%20&process=uncd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uncd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uncd.md)
