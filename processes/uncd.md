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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/uncd)

## Is uncd a virus?

The genuine uncd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.uncd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/uncd`.

## Can I disable uncd?

- Programs that use CFUserNotification probably cannot show alerts; in Apple's published source, a failed service lookup returns an error and the request is not sent. ([raw.githubusercontent.com](https://raw.githubusercontent.com/apple-oss-distributions/CF/main/CFUserNotification.c), inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does uncd do?

launchd runs uncd as root under the job com.apple.UserNotificationCenter, which provides the Mach service com.apple.UNCUserNotification. Apple's published CoreFoundation source sends CFUserNotification requests to a service with that name on macOS, but how uncd then handles them is not documented.

**Starts.** On demand.

**Connected with.** Alert dialogs shown by background programs through CFUserNotification.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.UNCUserNotification`.

## launchd jobs

- `com.apple.UserNotificationCenter` (daemon): `/System/Library/LaunchDaemons/com.apple.UserNotificationCenter.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [CFUserNotification.c](https://raw.githubusercontent.com/apple-oss-distributions/CF/main/CFUserNotification.c) (Apple open source on GitHub): Shows how programs send alert requests to uncd's service, without naming uncd.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about uncd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=uncd%3A%20&process=uncd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22uncd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
