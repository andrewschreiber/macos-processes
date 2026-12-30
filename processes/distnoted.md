---
name: "distnoted"
summary: "Runs the distributed notification server, which passes short broadcast messages between running apps and processes that registered for them."
summary_basis: documented
path: "/usr/sbin/distnoted"
kind: daemon and agent
launchd_labels: ["com.apple.distnoted.xpc.agent","com.apple.distnoted.xpc.daemon"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# distnoted

Runs the distributed notification server, which passes short broadcast messages between running apps and processes that registered for them.

macOS 13 to 27 · Macs and VMs · daemon and agent, runs as the logged-in user or \_distnote

[Web page with charts](https://usesour.com/docs/macos/distnoted)

## Why is distnoted using so much CPU?

- An app posts many notifications. Apple calls each post expensive and says the server's queue can fill up. ([developer.apple.com](https://developer.apple.com/documentation/foundation/distributednotificationcenter.md), documented)
- An app has suspended delivery and asked the server to hold its notifications, which queue until the queue is full. ([developer.apple.com](https://developer.apple.com/documentation/foundation/distributednotificationcenter/suspensionbehavior.md), documented)
- A faulty client app. An Emacs 24.3 user on OS X 10.9 saw high CPU use drop within seconds of quitting Emacs. ([lists.gnu.org](https://lists.gnu.org/archive/html/bug-gnu-emacs/2014-01/msg00351.html), reported)
- Steam in 2014. Several users on OS X 10.9 saw distnoted memory grow while it ran, in one case to over 4 GB. ([steamcommunity.com](https://steamcommunity.com/discussions/forum/2/35221031754365464/), reported)

**Normal or not?** More than one distnoted process is expected. In the old Emacs and Steam reports, the sign of a problem was growth that stopped when one app quit.

## What you can do

- Quit the app you suspect and watch distnoted in Activity Monitor. In 2014, a user saw it release memory after quitting Steam. **Risk:** Unsaved work in that app can be lost. ([steamcommunity.com](https://steamcommunity.com/discussions/forum/2/35221031754365464/), reported)
- Update the app that triggers it, or report the problem to its developer. Several Emacs users said newer builds solved it. **Risk:** Other behavior can change, and the problem may remain, as one Emacs user saw in a later build. ([gnu.emacs.bug.narkive.com](https://gnu.emacs.bug.narkive.com/B6FdEbAB/bug-15946-24-3-mac-os-x-mavericks-distnoted-process), reported)
- Quit the growing distnoted process in Activity Monitor. In 2014, a user saw it restart at once with normal memory use. **Risk:** Many apps rely on it, so messages can be lost and apps may misbehave. Growth can return while the triggering app runs. ([steamcommunity.com](https://steamcommunity.com/discussions/forum/2/35221031754365464/), reported)

## Is distnoted a virus?

The genuine distnoted is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.distnoted"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/distnoted`.

## Can I disable distnoted?

- Apps and system parts that use distributed notifications would probably stop receiving them from other processes. ([developer.apple.com](https://developer.apple.com/documentation/foundation/distributednotificationcenter.md), inferred)

## What does distnoted do?

Apps reach it through the DistributedNotificationCenter API. On macOS 27.3, launchd keeps an agent alive as the logged-in user and a daemon as \_distnote; the man page lists no configuration options.

**Starts.** Kept running by launchd.

**Connected with.** Messages between running apps (DistributedNotificationCenter).

**History.** The man page is dated July 1, 2005. Developers reported that since macOS 10.15 Catalina, observing all distributed notifications without a name is a privileged operation.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 31.3 MB in 19 copies |
| CPU time, idle desktop | 0.01 s in 30 minutes, 1.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 19 times in the first hour |
| Memory, login screen | 20.8 to 22.6 MB in up to 15 copies (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** `com.apple.distributed_notifications@Uv3`, `com.apple.distributed_notifications@0v3`, `com.apple.distributed_notifications@1v3`.
- **Network:** Apple documents these notifications as working only between tasks on a single computer.

<details><summary>All 4 entitlements</summary>

**Other**

- `com.apple.private.distributed-notification-0v3`
- `com.apple.private.security.sandbox-reference`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.distnoted.xpc.agent` (agent), session: Background: `/System/Library/LaunchAgents/com.apple.distnoted.xpc.agent.plist`
- `com.apple.distnoted.xpc.daemon` (daemon), session: System (behind a feature flag): `/System/Library/LaunchDaemons/com.apple.distnoted.xpc.daemon.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [bug\#15946: 24.3; Mac OS X, Mavericks, distnoted process](https://gnu.emacs.bug.narkive.com/B6FdEbAB/bug-15946-24-3-mac-os-x-mavericks-distnoted-process) (Narkive (GNU Emacs bug list), 2013-11-21): Bug thread tracing distnoted growth to one app, with test builds and users confirming the fix.
2. [Steam causing memory leak on OS X Mavericks](https://steamcommunity.com/discussions/forum/2/35221031754365464/) (Steam Community, 2014-08-18): Several users link memory growth to Steam, with system call traces and workarounds.

## What is missing

A supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about distnoted](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=distnoted%3A%20&process=distnoted) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22distnoted%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
