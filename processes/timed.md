---
name: "timed"
summary: "Keeps the Mac's clock accurate by comparing it with time servers and other reference clocks, then correcting it."
summary_basis: documented
path: "/usr/libexec/timed"
kind: daemon
launchd_labels: ["com.apple.timed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# timed

Keeps the Mac's clock accurate by comparing it with time servers and other reference clocks, then correcting it.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_timed |
| Starts | Kept running by launchd, on a schedule |
| Connected with | Date & Time settings, Set time and date automatically, Menu bar clock |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about timed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22timed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=timed%3A%20&process=timed) |

## What it does

launchd starts it at load as the \_timed user and keeps it alive. It merges time readings from its inputs and calculates how uncertain the clock is, which helps it schedule its next checks. It also takes power and battery conditions into account. Published log extracts show it receiving time from sources labeled NTP and APNS.

**History.** The man page says this timed first appeared in Mac OS X 10.13 and iOS 5.0. In macOS 10.13 High Sierra (2017) it replaced ntpd as the service that syncs the clock.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.timed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/timed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.3 to 2.4 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Automatic correction stops, so the clock can slowly drift. (inferred)
- Services that need an accurate clock, such as Kerberos sign-in and certificate checks, can fail once it is far enough off. (inferred)

**Supported way to turn it off.** System Settings \> General \> Date & Time \> Set time and date automatically

## Why it gets busy

- Startup: it reads its cached state, sets the system time, and waits for the network to reach a time server. ([reported](https://eclecticlight.co/2025/05/21/system-time-clocks-and-their-syncing-in-macos/))
- Periodic time checks. One observer of a macOS 10.13 beta reported a check about every 15 minutes. ([reported](https://developer.apple.com/forums/thread/83240))

**Normal or not?** It normally runs all the time, because launchd keeps it alive. In published logs, healthy syncs appear as "Received time" entries under com.apple.timed; a message that it wants time but has no network means it is waiting for a connection.

## What you can do

- If the clock is wrong, check in Terminal whether time is being received and from which source: log show --last 1h --predicate 'subsystem == "com.apple.timed"' **Risk:** None to the clock. It only reads the log. ([reported](https://eclecticlight.co/2025/05/21/system-time-clocks-and-their-syncing-in-macos/))
- If you use a VPN, consider it as a possible cause. Routing time requests through a VPN can cause wrong local time. **Risk:** None from checking. Turning the VPN off removes its protection. ([reported](https://eclecticlight.co/2025/05/21/system-time-clocks-and-their-syncing-in-macos/))
- In Date & Time settings, turn off automatic time, set the time by hand, restart, and turn automatic time back on. This fixed a clock 23 hours behind for one macOS 26.2 user. **Risk:** A wrong manual time can upset secure connections and file dates, and is not corrected until automatic time is on again. ([reported](https://talk.tidbits.com/t/mac-clock-lost-time-with-side-effects/32541))
- Request a one-time correction in Terminal: sudo sntp -sS time.apple.com **Risk:** Needs an administrator password and changes the system clock. Effect on timed is unclear; the cause may remain. ([reported](https://eclecticlight.co/2025/05/21/system-time-clocks-and-their-syncing-in-macos/))

## What it can reach

- **Entitlements:** 17, among them Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.timed.xpc`.
- **Network:** Connects to the server set in Date & Time, normally time.apple.com. Apple lists time.apple.com and time-macos.apple.com on UDP port 123 for setting date and time.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.developer.networking.multicast`, `com.apple.private.ids.messaging`, `com.apple.private.ids.messaging.high-priority`, `com.apple.security.network.client`, `com.apple.security.network.server`

**Other:** `com.apple.CommCenter.fine-grained`, `com.apple.adjtime`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.nano.nanoregistry`, `com.apple.nano.nanoregistry.pairunpairobliterate`, `com.apple.private.application-service-browse`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.settime`, `com.apple.security.system-groups`, `com.apple.springboard.CFUserNotification`, `com.apple.timed.remote`, `com.apple.tzlink.allow`

</details>

## Files

- `/etc/ntp.conf`: Holds the NTP server chosen in Date & Time settings. ([source](https://eclecticlight.co/2017/10/27/has-anyone-got-the-time-how-high-sierra-has-changed-time-synchronisation))
- `/var/db/timed/com.apple.timed.plist`: Cached state, including details of the last NTP attempt. ([source](https://eclecticlight.co/2017/10/27/has-anyone-got-the-time-how-high-sierra-has-changed-time-synchronisation))
- `/var/db/timed/Library/Preferences/com.apple.timed.plist`: Preferences reported on macOS 10.13. The author who described them advises leaving them alone. ([source](https://eclecticlight.co/2017/10/27/has-anyone-got-the-time-how-high-sierra-has-changed-time-synchronisation))
- `/System/Library/LaunchDaemons/com.apple.timed.plist`: The launchd job, part of the protected system. ([source](https://eclecticlight.co/2017/10/27/has-anyone-got-the-time-how-high-sierra-has-changed-time-synchronisation))

## Management profile keys

- `timeServer (TimeServer payload, PayloadType com.apple.MCX)`: Sets the Mac's time server. The last payload installed wins, and removing it does not restore the earlier setting. ([source](https://developer.apple.com/documentation/devicemanagement/timeserver.md))

## launchd jobs

- `com.apple.timed` (daemon): `/System/Library/LaunchDaemons/com.apple.timed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [System time, clocks and their syncing in macOS](https://eclecticlight.co/2025/05/21/system-time-clocks-and-their-syncing-in-macos/) (The Eclectic Light Company, 2025-05-21): Walks through log entries from startup to first sync and explains VPN and virtual machine clock problems.
2. [Mac clock lost time ... with side effects](https://talk.tidbits.com/t/mac-clock-lost-time-with-side-effects/32541) (TidBITS Talk, 2025-12): A macOS 26.2 case of a clock 23 hours behind, affecting Maps and Weather.
3. [Has anyone got the time? How High Sierra has changed time synchronisation](https://eclecticlight.co/2017/10/27/has-anyone-got-the-time-how-high-sierra-has-changed-time-synchronisation) (The Eclectic Light Company, 2017-10-27): Describes the three timed property lists and a prompt about incoming connections to timed.
4. [ntpd, timed and chronyd in 10.13](https://developer.apple.com/forums/thread/83240) (Apple Developer Forums, 2017-07): A user's early observations of timed polling and an adjtime bug in the 10.13 beta.

## Not known yet

- Result of removing it

## Discuss timed

Seen it use too much CPU, or know what is missing here? [Open an issue about timed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=timed%3A%20&process=timed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22timed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/timed.md)
