---
name: "tzlinkd"
summary: "Changes the Mac's system time zone by checking the requested zone and pointing the system link at the matching file."
summary_basis: documented
path: "/usr/libexec/tzlinkd"
kind: daemon
launchd_labels: ["com.apple.tzlinkd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# tzlinkd

Changes the Mac's system time zone by checking the requested zone and pointing the system link at the matching file.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Time zone in System Settings \> General \> Date & Time |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about tzlinkd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tzlinkd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tzlinkd%3A%20&process=tzlinkd) |

## What it does

In Apple's libutil source, the function tzlink sends a time zone name, such as America/Los\_Angeles, to the com.apple.tzlink service, handled by a root daemon. The caller needs an entitlement, the zone file must exist with the correct owner and permissions, and a successful change posts a SignificantTimeChangeNotification.

**History.** Apple's tzlink header, copyright 2013, says the call always returns ENOTSUP on OS X, but the published tzlink.c now includes macOS in the supported code path.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.tzlinkd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/tzlinkd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Time zone changes made through Apple's tzlink call, which returns EIO when it cannot communicate with the daemon. ([documented](https://github.com/apple-oss-distributions/libutil/blob/main/tzlink.h))

## Why it gets busy

- An entitled system client asks to change the time zone. ([documented](https://github.com/apple-oss-distributions/libutil/blob/main/tzlink.h))

## What it can reach

- **Entitlements:** 3, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.tzlink`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.timezone`, `com.apple.rootless.volume.Preboot`

**Other:** `seatbelt-profiles`

</details>

## Files

- `/var/db/timezone/localtime`: The system time zone link. A developer who worked on iOS 27 reports that only tzlinkd moves it. ([source](https://github.com/owngoal-dev/icli/pull/2))
- `/var/db/timezone/zoneinfo`: The time zone directory, per the tzset man page. ([source](https://keith.github.io/xcode-man-pages/tzset.3.html))

## launchd jobs

- `com.apple.tzlinkd` (daemon): `/System/Library/LaunchDaemons/com.apple.tzlinkd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [device timezone: read and set the system time zone](https://github.com/owngoal-dev/icli/pull/2) (github.com, 2026-10-04): Developer notes on how tzlinkd, timed and notifyd interact, tested on iOS 27, not macOS.
2. [libutil: tzlink.h](https://github.com/apple-oss-distributions/libutil/blob/main/tzlink.h) (github.com/apple-oss-distributions): Apple's description of the tzlink call, root daemon, file checks and main error codes.
3. [libutil: tzlink.c](https://github.com/apple-oss-distributions/libutil/blob/main/tzlink.c) (github.com/apple-oss-distributions): Shows how a client sends the zone name to the privileged Mach service and reads the reply.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss tzlinkd

Seen it use too much CPU, or know what is missing here? [Open an issue about tzlinkd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=tzlinkd%3A%20&process=tzlinkd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22tzlinkd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tzlinkd.md)
