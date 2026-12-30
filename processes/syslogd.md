---
name: "syslogd"
summary: "The Apple System Log server stores messages from the kernel and the older syslog and asl interfaces, or writes them to log files."
summary_basis: documented
path: "/usr/sbin/syslogd"
kind: daemon
launchd_labels: ["com.apple.syslogd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# syslogd

The Apple System Log server stores messages from the kernel and the older syslog and asl interfaces, or writes them to log files.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Kept running by launchd |
| Connected with | Console app, syslog command, system.log, Apple System Log (ASL) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about syslogd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22syslogd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=syslogd%3A%20&process=syslogd) |

## What it does

launchd starts syslogd as root and keeps it running. It takes messages from UNIX domain sockets, the kernel and, if configured, a UDP socket. Rules in /etc/asl.conf decide what goes into the data store or into text files. Most macOS logging moved to the separate unified log in macOS Sierra, so syslogd now belongs to the older logging system.

**History.** The manual says syslogd first appeared in 4.3BSD and the Apple System Log facility in Mac OS X 10.4. In 2016, macOS Sierra replaced most traditional text logs with the unified log.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.syslogd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/syslogd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 15 in 30 minutes |
| Memory, login screen | 1.3 to 1.4 MB (4 runs) |
| CPU time, minimal VM image | 0.85 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Messages sent through the older syslog and asl interfaces would not be received or saved. (inferred)
- Text logs that syslogd writes, such as system.log, would stop getting new entries. (inferred)

## Why it gets busy

- Another process sends a flood of log messages. (inferred)
- The data store is being cleaned up. The manual says syslogd runs aslmanager shortly after startup, at local midnight, and when a store file reaches its size limit. ([documented](https://leancrew.com/all-this/man/man8/syslogd.html))
- In a 2008 report, from before the unified log, messages piled up in memory while syslogd searched, deleted and compressed its data store. ([reported](https://lists.apple.com/archives/darwin-dev/2008/Oct/msg00099.html), not rechecked)

## What you can do

- In Console, including system.log, look for one process that repeats the same message, then update or fix it. **Risk:** None from reading logs; otherwise depends on what you change in the noisy app. (inferred)
- On macOS 27 before 27.3, update to 27.3 or later to fix a syslog flaw that could let an app gain root privileges. **Risk:** Full system update; back up and check software compatibility first. ([documented](https://support.apple.com/en-us/150143))

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.system.logger`.
- **Network:** It can receive syslog messages from other devices over UDP, but the manual says no UDP sockets are open by default; an administrator must add a listener.

## Files

- `/var/log/asl`: The Apple System Log data store. ([source](https://leancrew.com/all-this/man/man8/syslogd.html))
- `/etc/asl.conf`: Rules for storing and routing messages, read at startup and on a HUP signal. ([source](https://keith.github.io/xcode-man-pages/asl.conf.5.html))
- `/etc/asl`: Optional directory of extra rule files, read by syslogd and aslmanager. ([source](https://keith.github.io/xcode-man-pages/asl.conf.5.html))
- `/var/log/system.log`: Traditional text log that rules in Apple's published asl.conf route messages to. ([source](https://git.saurik.com/apple/syslog.git/blob/HEAD:/syslogd.tproj/asl.conf.osx))

## launchd jobs

- `com.apple.syslogd` (daemon): `/System/Library/LaunchDaemons/com.apple.syslogd.plist`

## Security history

- [CVE-2026-113929](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to gain root privileges. Apple names the component syslog, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS syslogd Vulnerability CVE-2026-113929 Allows Local Apps to Gain Root Privileges](https://cybersecuritynews.com/macos-syslogd-vulnerability/) (Cyber Security News, 2026-12-21): Explains the cause of the flaw fixed in macOS 27.3, with update advice for managed Macs.
2. [ASL.CONF(5) File Formats Manual](https://keith.github.io/xcode-man-pages/asl.conf.5.html) (keith.github.io, 2008-09-19): Full syntax of the storage and routing rules.
3. [SYSLOGD(8) System Manager's Manual](https://leancrew.com/all-this/man/man8/syslogd.html) (leancrew.com): Web copy of Apple's manual page, with the modules, network input, files and expiry rules.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem

## Discuss syslogd

Seen it use too much CPU, or know what is missing here? [Open an issue about syslogd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=syslogd%3A%20&process=syslogd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22syslogd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/syslogd.md)
