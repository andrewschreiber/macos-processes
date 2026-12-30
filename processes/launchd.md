---
name: "launchd"
summary: "The first process macOS starts. It boots the system, then starts, stops and supervises daemons, agents and XPC services."
summary_basis: documented
path: "/sbin/launchd"
kind: first system process
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# launchd

The first process macOS starts. It boots the system, then starts, stops and supervises daemons, agents and XPC services.

| | |
|---|---|
| Kind | first system process |
| Runs as | root |
| Starts | With the system: the kernel starts it as process 1 |
| Connected with | Startup and login, Login Items & Extensions in System Settings, launchctl in Terminal, LaunchAgents and LaunchDaemons, XPC services inside apps |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about launchd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22launchd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=launchd%3A%20&process=launchd) |

## What it does

It reads property list files that describe each job and, where possible, starts jobs only on demand. Users and admins control it through launchctl, not directly.

**History.** launchd replaced the BSD-style init and SystemStarter in Mac OS X 10.4 Tiger (2005). Its last open source release came with OS X 10.9.5, and in 10.10 its code moved into the closed-source libxpc. macOS 26 added a third job folder, /System/Library/LaunchAngels.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.launchd"' PID && echo "signed by Apple"
```

Apple's file is at `/sbin/launchd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 25 MB |
| CPU time, idle desktop | 1.56 s in 30 minutes, 13.11 s in the first hour after startup |
| Wakeups, idle desktop | 373 in 30 minutes |
| Memory, login screen | 11 MB (4 runs) |
| CPU time, minimal VM image | 28.66 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- macOS cannot boot or keep running. (inferred)
- Daemons, agents and XPC services are not started or managed. (inferred)

## Why it gets busy

- A background job keeps crashing or quitting, and launchd restarts it about every 10 seconds, logging "Service only ran for 0 seconds. Pushing respawn out by 10 seconds." ([reported](https://eclecticlight.co/2015/04/02/qa-why-are-my-logs-filling-with-these-messages/))
- On a hosted Mac (macOS version not stated), high CPU use in launchd and coreaudiod followed a Bluetooth daemon (blued) crash. ([reported](https://docs.macstadium.com/iaas/iaas-faqs/why-are-coreaudiod-and-launchd-using-a-high-amount-of-resources.md))

**Normal or not?** launchd always runs as process ID 1, from boot to shutdown. Repeated log messages about delaying the respawn of one service point to a problem with that service.

## What you can do

- In Console, find the service named in the repeated respawn messages and install the vendor's latest version. If that fails, uninstall it by following the removal details in its original installer. **Risk:** Removal ends the software's features. Deleting only its property list can leave other parts behind, which may cause problems. ([reported](https://eclecticlight.co/2015/04/02/qa-why-are-my-logs-filling-with-these-messages/))
- To check login and background items, run: sfltool dumpbtm **Risk:** This only prints status, but sfltool resetbtm resets login and background item data. ([documented](https://support.apple.com/guide/deployment/depdca572563/web))

## What it can reach

- **Entitlements:** 32, among them protected system storage (5), security controls (2), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.driverkitd`, `com.apple.private.security.storage.launchd`, `com.apple.rootless.restricted-block-devices`, `com.apple.rootless.storage.early_boot_mount`, `com.apple.rootless.volume.Preboot`

**Security controls:** `com.apple.private.amfi.can-allow-non-platform`, `com.apple.private.endpoint-security.submit.bootstrap`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.kernel.darkboot`, `com.apple.private.kernel.system-override`

**Network and iCloud:** `com.apple.security.network.server`

**Other:** `com.apple.apfs.get-dev-by-role`, `com.apple.developer.hardened-process`, `com.apple.developer.hardened-process.hardened-heap`, `com.apple.developer.lockdown-mode.state`, `com.apple.private.delegate-signals`, `com.apple.private.persona-mgmt`, `com.apple.private.pmap.load-trust-cache`, `com.apple.private.record_system_event`, `com.apple.private.roots-installed-read-write`, `com.apple.private.security.disk-device-access`, `com.apple.private.security.signal-critical-processes`, `com.apple.private.security.signal-exempt`, `com.apple.private.security.system-mount-authority`, `com.apple.private.set-atm-diagnostic-flag`, `com.apple.private.shared-region.config`, `com.apple.private.spawn-panic-crash-behavior`, `com.apple.private.spawn-subsystem-root`, `com.apple.private.vfs.allow-low-space-writes`, `com.apple.private.vfs.graftdmg`, `com.apple.private.vfs.pivot-root`, `com.apple.security.script-restrictions`

</details>

## Files

- `/Library/LaunchDaemons`: Job files for third-party system daemons. ([source](https://support.apple.com/guide/terminal/script-management-with-launchd-apdc6c1077b-5d5d-4d35-9c19-60f2397b2369/mac))
- `/Library/LaunchAgents`: Jobs for third-party agents, for all users. ([source](https://support.apple.com/guide/terminal/script-management-with-launchd-apdc6c1077b-5d5d-4d35-9c19-60f2397b2369/mac))
- `~/Library/LaunchAgents`: Jobs for the logged-in user's agents only. ([source](https://support.apple.com/guide/terminal/script-management-with-launchd-apdc6c1077b-5d5d-4d35-9c19-60f2397b2369/mac))
- `/System/Library/LaunchDaemons and /System/Library/LaunchAgents`: Jobs for Apple's own daemons and agents. ([source](https://support.apple.com/guide/terminal/script-management-with-launchd-apdc6c1077b-5d5d-4d35-9c19-60f2397b2369/mac))

## Management profile keys

- `com.apple.servicemanagement: Rules (RuleType Label or LabelPrefix)`: Rules (Label or LabelPrefix): Automatically approves background items whose launchd Label matches. It does not control launchd itself. ([source](https://support.apple.com/guide/deployment/depdca572563/web))

## Security history

- [CVE-2026-112445](https://support.apple.com/en-us/149521), fixed in macOS 27.2: An app may be able to gain root privileges. Apple names the component libxpc, not this process.
- [CVE-2006-1471](https://support.apple.com/en-au/104054), fixed in Mac OS X 10.4.7: Local users may gain elevated privileges.

- MITRE ATT&CK [T1543.004](https://attack.mitre.org/techniques/T1543/004/) (abused): Launch Daemons are plist files used to interact with Launchd, the service management framework used by macOS.
- MITRE ATT&CK [T1569.001](https://attack.mitre.org/techniques/T1569/001/) (abused): Launchctl interfaces with launchd, the service management framework for macOS.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [How DAS starts up and loads 700 background activities](https://eclecticlight.co/2026/07/20/how-das-starts-up-and-loads-700-background-activities/) (The Eclectic Light Company, 2026-07-20): Startup log timing on macOS 26.5.2, and why job schedules can differ from the property list.
2. [Welcome to Tahoe's Launch Angels](https://eclecticlight.co/2025/10/03/welcome-to-tahoes-launch-angels/) (The Eclectic Light Company, 2025-10-03): Compares daemons, agents and macOS 26 LaunchAngels, with their property lists.
3. [MacOS services failed to start after reboot](https://developer.apple.com/forums/thread/743998) (Apple Developer Forums, 2024-01): An Apple engineer reads a launchd log, suggests Background Task Management is blocking an agent, and proposes a restart test.
4. [Q&A: Why are my logs filling with these messages?](https://eclecticlight.co/2015/04/02/qa-why-are-my-logs-filling-with-these-messages/) (The Eclectic Light Company, 2015-04-02): Shows how to trace repeated respawn messages to their source.
5. [Running software automatically using launchd](https://eclecticlight.co/2021/09/13/running-software-automatically-using-launchd/) (The Eclectic Light Company, 2021-09-13): Explains the main job file keys and when to use an agent or a daemon.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss launchd

Seen it use too much CPU, or know what is missing here? [Open an issue about launchd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=launchd%3A%20&process=launchd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22launchd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/launchd.md)
