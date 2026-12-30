---
name: "UserEventAgent"
summary: "Loads Apple's system plugins that watch for high-level system events launchd cannot monitor directly."
summary_basis: documented
path: "/usr/libexec/UserEventAgent"
kind: daemon and agent
launchd_labels: ["com.apple.UserEventAgent-Aqua","com.apple.UserEventAgent-CryptexContainer","com.apple.UserEventAgent-LoginWindow","com.apple.UserEventAgent-System"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UserEventAgent

Loads Apple's system plugins that watch for high-level system events launchd cannot monitor directly.

macOS 13 to 27 · Macs and VMs · daemon and agent, runs as the logged-in user or root

[Web page with charts](https://usesour.com/docs/macos/usereventagent)

## Why is UserEventAgent using so much CPU?

- The load can have many causes, including a bug in recently added hardware or software. ([howtogeek.com](https://www.howtogeek.com/338994/what-is-usereventagent-and-why-is-it-running-on-my-mac/), reported)
- Historical, macOS High Sierra in December 2017: some users saw very high CPU and memory use with the log message "Month 13 is out of bounds". ([mjtsai.com](https://mjtsai.com/blog/2017/12/06/month-13-is-out-of-bounds/), reported)

## What you can do

- Restart the Mac. If high use continues, disable recently added hardware or software, and if the load stops, look for an update to that item. **Risk:** That device or app does not work while off. ([howtogeek.com](https://www.howtogeek.com/338994/what-is-usereventagent-and-why-is-it-running-on-my-mac/), reported)

## Is UserEventAgent a virus?

The genuine UserEventAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.UserEventAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/UserEventAgent`.

## Can I disable UserEventAgent?

- Handling of the system events that launchd leaves to the plugins. (inferred)
- Probably the scheduled background activities it starts, such as automatic Time Machine backups, based on macOS Sierra logs. ([eclecticlight.co](https://eclecticlight.co/2017/02/14/how-time-machine-backups-are-launched-in-sierra/), inferred)

## What does UserEventAgent do?

Separate launchd jobs run it as root for the system and as the logged-in user for the desktop session, so several copies are expected. In macOS Sierra logs, its com.apple.cts component started scheduled work on instructions from Duet Activity Scheduler, and its launchd jobs still register the com.apple.xpc.activity services.

**Starts.** Kept running by launchd.

**Connected with.** Time Machine automatic backups, Scheduled background activities, Bluetooth, Bonjour, Time zone.

**History.** It was already present in Mac OS X 10.5 Leopard. A 2008 Macworld column covers it being shown as not responding in Activity Monitor.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 13.5 MB in 2 copies |
| CPU time, idle desktop | 0.05 s in 30 minutes, 1.78 s in the first hour after startup |
| Wakeups, idle desktop | 34 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 6.3 to 6.7 MB in up to 2 copies (4 runs) |
| CPU time, minimal VM image | 0.17 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 29, among them private user data (1), protected system storage (2), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.xpc.activity.control`, `com.apple.xpc.activity.unmanaged`.

<details><summary>All 29 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.private.security.storage.os_eligibility.readonly`
- `com.apple.rootless.storage.lockoutagent`

**Kernel and hardware**

- `com.apple.hid.transport.user-access`
- `com.apple.iokit.wakerequest`
- `com.apple.private.kernel.get-kext-info`

**Network and iCloud**

- `com.apple.networkd_privileged`

**Other**

- `com.apple.CommCenter.fine-grained`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.diagnosticpipeline.request`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.locationd.status`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.ReportSystemMemory`
- `com.apple.private.externalaccessory.showallaccessories`
- `com.apple.private.findmymacd.spi`
- `com.apple.private.ioaccelmemoryinfo`
- `com.apple.private.nehelper.privileged`
- `com.apple.private.sharing.unlock-manager`
- `com.apple.private.vfs.allow-low-space-writes`
- `com.apple.private.xpc.launchd.event-monitor`
- `com.apple.rapport.Client`
- `com.apple.runningboard.process-state`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.sysmond.client`
- `com.apple.systemstatus.domains`
- `com.apple.wifi.events`

</details>

## Files

- `/System/Library/UserEventPlugins`: Folder of system-provided plugins it loads, as listed in the man page. ([source](https://www.unix.com/man_page/mojave/8/usereventagent/))

## launchd jobs

- `com.apple.UserEventAgent-Aqua` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.UserEventAgent-Aqua.plist`
- `com.apple.UserEventAgent-CryptexContainer` (agent), session: CryptexContainer: `/System/Library/LaunchAgents/com.apple.UserEventAgent-CryptexContainer.plist`
- `com.apple.UserEventAgent-LoginWindow` (agent), session: LoginWindow: `/System/Library/LaunchAgents/com.apple.UserEventAgent-LoginWindow.plist`
- `com.apple.UserEventAgent-System` (daemon): `/System/Library/LaunchDaemons/com.apple.UserEventAgent-System.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [UserEventAgent not responding?](https://www.macworld.com/article/191221/0627bugsnfixes.html) (Macworld, 2008-06-27): Explains a false "not responding" alarm in Leopard triggered by an audio app.
2. [Month 13 Is Out of Bounds](https://mjtsai.com/blog/2017/12/06/month-13-is-out-of-bounds/) (mjtsai.com, 2017-12-06): Reports on the High Sierra date bug, with conflicting accounts of which update fixed it.
3. [How Time Machine backups are launched in Sierra](https://eclecticlight.co/2017/02/14/how-time-machine-backups-are-launched-in-sierra/) (eclecticlight.co, 2017-02-14): Log excerpts of a scheduler request starting a Time Machine backup.
4. [What Is UserEventAgent, and Why Is It Running on My Mac?](https://www.howtogeek.com/338994/what-is-usereventagent-and-why-is-it-running-on-my-mac/) (How-To Geek, 2018-01-17): Explains the plugins and how to narrow down heavy resource use.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about UserEventAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UserEventAgent%3A%20&process=UserEventAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UserEventAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
