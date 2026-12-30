---
name: "smd"
summary: "Backs Apple's ServiceManagement framework, which apps use to register login items, launch agents, launch daemons and helper tools."
summary_basis: documented
path: "/usr/libexec/smd"
kind: daemon
launchd_labels: ["com.apple.xpc.smd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# smd

Backs Apple's ServiceManagement framework, which apps use to register login items, launch agents, launch daemons and helper tools.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Login Items in System Settings, Apps that install a background helper, SMAppService and SMJobBless, Managed login items from device management |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about smd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smd%3A%20&process=smd) |

## What it does

The daemon runs as root and answers requests on the Mach service com.apple.xpc.smd. Logs posted by developers show it handling SMAppService registrations, submitting the jobs, and checking with Background Task Management whether an item is allowed to run. The older SMJobBless call, which installs a privileged helper tool, also goes through smd, according to security researchers.

**History.** The man page is dated March 10, 2014. macOS 13 added SMAppService, replacing SMLoginItemSetEnabled and property lists installed in the LaunchAgents and LaunchDaemons folders.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.xpc.smd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/smd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.5 to 1.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps probably could not register or remove login items, launch agents and launch daemons through ServiceManagement. (inferred)

## Why it gets busy

- An app registers a launch agent; the smd log shows the registration, job submission and Background Task Management lookups. ([reported](https://developer.apple.com/forums/thread/765267))

## What you can do

- If a helper does not start, it may not be registered: check for its item in System Settings \> General \> Login Items. **Risk:** None from viewing. ([inferred](https://support.apple.com/en-sa/guide/deployment/depdca572563/web))
- Run sfltool dumpbtm in Terminal to print the status of login and background items, including loaded service management payloads. **Risk:** Read-only, but the output lists installed background software; review before sharing. ([documented](https://support.apple.com/en-sa/guide/deployment/depdca572563/web))
- To see why a registration fails, run log stream with debug and info output, filtered to the processes smd and backgroundtaskmanagementd, then repeat the action. An Apple engineer recommends this. **Risk:** Read-only, but logs can contain app names and paths. ([documented](https://developer.apple.com/forums/thread/707482), not rechecked)
- To clear login and background item data between tests, run sfltool resetbtm in Terminal, then restart the Mac as Apple recommends. **Risk:** It resets login and background item data, not only the data of one broken app. Earlier choices may have to be made again. ([documented](https://support.apple.com/en-sa/guide/deployment/depdca572563/web))

## What it can reach

- **Entitlements:** 8, among them protected system storage (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.xpc.smd`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.xpc.effective-root`

**Other:** `com.apple.private.allow-bless`, `com.apple.private.coreservices.canmanagebackgroundtasks`, `com.apple.private.xpc.aux-bootstrap`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.private.xpc.launchd.loginitem-bootstrapper`, `com.apple.private.xpc.launchd.system-job-bootstrap`, `com.apple.private.xpc.protected-services`

</details>

## Management profile keys

- `com.apple.servicemanagement: Rules`: Does not control smd itself. Automatically enables and allows login and background items that match a rule. Needs macOS 13 or later and user-approved MDM. ([source](https://developer.apple.com/tutorials/data/documentation/devicemanagement/servicemanagementmanagedloginitems.md))

## launchd jobs

- `com.apple.xpc.smd` (daemon): `/System/Library/LaunchDaemons/com.apple.xpc.smd.plist`

## Security history

- [CVE-2023-32405](https://support.apple.com/106333), fixed in macOS Ventura 13.4: An app may be able to gain root privileges. Apple's entry does not name smd. The researcher who found the flaw describes it in the smd service. Apple names the component libxpc, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [SMAppService: How to recover from broken LaunchDaemon registration in Login Items](https://developer.apple.com/forums/thread/707482) (Apple Developer Forums, 2022-06): An Apple engineer gives the full smd log command and explains why login item entries persist.
2. [My system daemons are not getting launched in MacOS 15x post reboot](https://developer.apple.com/forums/thread/774603) (Apple Developer Forums, 2025-02): The smd log line for a launch daemon blocked after a reboot on macOS 15.
3. [SMAppService fails to register agent with MDM](https://developer.apple.com/forums/thread/765267) (Apple Developer Forums, 2024-10): Detailed smd log of a failed registration when the app is installed through MDM; no confirmed cause.
4. [Don't Talk All at Once! Elevating Privileges on macOS by Audit Token Spoofing](https://infocondb.org/con/objective-by-the-sea/objective-by-the-sea-version-60/dont-talk-all-at-once-elevating-privileges-on-macos-by-audit-token-spoofing) (InfoconDB, 2023-10): Conference talk abstract that ties CVE-2023-32405 to smd.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss smd

Seen it use too much CPU, or know what is missing here? [Open an issue about smd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=smd%3A%20&process=smd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22smd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/smd.md)
