---
name: "notifyd"
summary: "Server behind Apple's notify(3) interface, passing short event messages between programs and system services. launchd starts it during system startup."
summary_basis: documented
path: "/usr/sbin/notifyd"
kind: daemon
launchd_labels: ["com.apple.notifyd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# notifyd

Server behind Apple's notify(3) interface, passing short event messages between programs and system services. launchd starts it during system startup.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Darwin notifications (the notify.h interface), Core Foundation's Darwin notification center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about notifyd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22notifyd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=notifyd%3A%20&process=notifyd) |

## What it does

Programs register for named events and receive them by Mach message, signal, file descriptor or dispatch queue, or check shared memory. Events are stateless, several quick posts of one name can arrive as one, and Apple says all are system-wide, with no per-user sessions.

**History.** The man page that ships with macOS is dated March 24, 2003.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.notifyd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/notifyd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.6 MB |
| CPU time, idle desktop | 0.15 s in 30 minutes, 2.7 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Memory, login screen | 1.5 to 1.7 MB (4 runs) |
| CPU time, minimal VM image | 0.08 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Programs and system services waiting for notify(3) events would probably not receive them. (inferred)
- Programs that cannot reach notifyd get a server-not-found status, usually because sandboxing blocks access, Apple says. ([documented](https://raw.githubusercontent.com/apple-oss-distributions/Libnotify/main/notify.3))

## Why it gets busy

- Probably many posts or registrations from other programs, so the source of the load may be another process. (inferred)

## What you can do

- Only for IBM Notifier's error "Notifications are not allowed for this application" right after its notification profile is installed: IBM's wiki says to run sudo killall notifyd, then retry the alert. **Risk:** Needs administrator rights; other programs may miss events. IBM says it works only after the error, not as prevention. ([reported](https://github.com/IBM/mac-ibm-notifications/wiki/Known-Issues-And-Fixes))

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.system.notification_center`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.private.xpc.launchd.ios-system-session`, `seatbelt-profiles`

</details>

## Files

- `/var/log/notifyd.log`: Default debug log, used when notifyd runs with -d. ([source](https://github.com/apple-oss-distributions/Libnotify/blob/main/notifyd/notifyd.c))
- `/etc/notify.conf`: Configuration file, per Apple's published source. ([source](https://github.com/apple-oss-distributions/Libnotify/blob/main/notifyd/notifyd.c))
- `/var/run/notifyd_<pid>.status`: Status report notifyd can write; the long form lists names, subscriptions and per-process counts. ([source](https://github.com/apple-oss-distributions/Libnotify/blob/main/notifyd/notifyd.c))

## launchd jobs

- `com.apple.notifyd` (daemon), session: System: `/System/Library/LaunchDaemons/com.apple.notifyd.plist`

## Security history

- [CVE-2026-64739](https://support.apple.com/en-us/128067), fixed in macOS Tahoe 26.6: An attacker may be able to cause unexpected app termination. Apple names the component Libnotify, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Apple Libnotify/notifyd Stack Overflow (CVE-2026-64739) — Discovered by ThreatBook XGPT](https://threatbook.io/blog/apple-libnotify-cve-2026-64739) (threatbook.io, 2026-07-28): The finder's account of the notifyd flaw, its limits, and each system's fixed version.
2. [Libnotify: notifyd/notifyd.c](https://github.com/apple-oss-distributions/Libnotify/blob/main/notifyd/notifyd.c) (github.com): Apple's source code for posting events, counting clients and writing status reports.
3. [Libnotify: notify.3 man page](https://raw.githubusercontent.com/apple-oss-distributions/Libnotify/main/notify.3) (raw.githubusercontent.com): Apple's manual: delivery methods, naming rules, merged events and queue limits.
4. [Known Issues And Fixes](https://github.com/IBM/mac-ibm-notifications/wiki/Known-Issues-And-Fixes) (github.com, 2023-08-01): Full deployment workflow for admins whose IBM Notifier alerts fail right after profile installation.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to

## Discuss notifyd

Seen it use too much CPU, or know what is missing here? [Open an issue about notifyd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=notifyd%3A%20&process=notifyd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22notifyd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/notifyd.md)
