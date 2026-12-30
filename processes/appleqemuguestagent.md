---
name: "AppleQEMUGuestAgent"
summary: "Apple's guest agent for macOS virtual machines. It handles commands and events in QMP, the QEMU virtualization software's message format."
summary_basis: documented
path: "/usr/libexec/AppleQEMUGuestAgent"
kind: daemon
launchd_labels: ["com.apple.AppleQEMUGuestAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleQEMUGuestAgent

Apple's guest agent for macOS virtual machines. It handles commands and events in QMP, the QEMU virtualization software's message format.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | macOS virtual machines, Apple Virtualization framework |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about AppleQEMUGuestAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleQEMUGuestAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleQEMUGuestAgent%3A%20&process=AppleQEMUGuestAgent) |

## What it does

launchd runs it as root and keeps it alive; Apple's man page says it works only as a launchd job and should not be run from the command line. A third-party guest agent project reports that it uses the VirtIO console channel on hosts built on Apple's Virtualization framework, but does not launch in macOS guests under plain QEMU/KVM, such as Proxmox.

**History.** Its man page is dated June 12, 2018 and listed with macOS 10.14 Mojave. Users reported it in the 10.14.1 beta in October 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleQEMUGuestAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/AppleQEMUGuestAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.01 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.4 to 1.5 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- In a macOS virtual machine, host tools that send it commands would probably get no answer. (inferred)

## Why it gets busy

- On macOS 10.14.1 beta in 2018, it could not open its serial port, exited, and was restarted by launchd about every second, flooding the logs. ([reported](https://forums.docker.com/t/applevirtui-errors-in-guestagent-log/59884))

## What it can reach

- **Privacy:** Apple lets it use without asking you: all files (Full Disk Access).
- **Entitlements:** 3, among them private user data (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.admin.writeconfig`, `com.apple.private.security.storage-exempt.heritable`

</details>

## Files

- `/var/log/guestagent.log`: Log where users saw its version line and serial port errors on macOS 10.14.1 beta in 2018. Not confirmed for current macOS. ([source](https://forums.docker.com/t/applevirtui-errors-in-guestagent-log/59884))

## launchd jobs

- `com.apple.AppleQEMUGuestAgent` (daemon): `/System/Library/LaunchDaemons/com.apple.AppleQEMUGuestAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [mac-guest-agent: Native QEMU Guest Agent for macOS and OS X VMs](https://github.com/mav2287/mac-guest-agent) (github.com): Third-party agent project. Explains why Apple's agent does not launch under QEMU or Proxmox, and gives its command count.
2. [Mojave beta 10.14.1 weird console message](https://developer.apple.com/forums/thread/109460) (developer.apple.com, 2018-10): Several users report the same log flood on the 10.14.1 beta. No Apple reply appears.
3. [AppleVirtUI errors in guestagent.log](https://forums.docker.com/t/applevirtui-errors-in-guestagent-log/59884) (forums.docker.com, 2018-10-04): Shows the serial port error alongside the launchd restart messages.
4. [AppleQEMUGuestAgent(8)](https://keith.github.io/xcode-man-pages/AppleQEMUGuestAgent.8.html) (keith.github.io, 2018-06-12): Web copy of the man page.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss AppleQEMUGuestAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleQEMUGuestAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleQEMUGuestAgent%3A%20&process=AppleQEMUGuestAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleQEMUGuestAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appleqemuguestagent.md)
