---
name: "writeconfig"
summary: "Makes protected system changes as root for Apple tools such as System Settings and sysadminctl."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/SystemAdministration.framework/XPCServices/writeconfig.xpc/Contents/MacOS/writeconfig"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# writeconfig

Makes protected system changes as root for Apple tools such as System Settings and sysadminctl.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | System Settings, Directory Utility, sysadminctl, systemsetup |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about writeconfig](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22writeconfig%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=writeconfig%3A%20&process=writeconfig) |

## What it does

This XPC service in Apple's private SystemAdministration framework starts when an Apple program connects to it. Its entitlements cover areas such as privacy permissions, Gatekeeper settings, shared folders and time, but Apple does not document what it does with each one.

**History.** Emil Kvarnhammar brought it to public attention in 2015 with the rootpipe flaw. OS X 10.10.3 began to require a private Apple entitlement from clients, and 10.10.4 also limited the disk locations they may run from.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.systemadministration.writeconfig"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/SystemAdministration.framework/XPCServices/writeconfig.xpc/Contents/MacOS/writeconfig`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.02 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 to 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Administrative changes that Apple tools hand to it, such as parts of deleting a user account with sysadminctl, would probably fail or stay incomplete. ([inferred](https://rdowd.com/abusing-system-administration-for-fun-and-profit-part-1-of-3/))

## Why it gets busy

- Deleting a user account with sysadminctl: a researcher on macOS 15.5 saw it carry out many of the file deletions. ([reported](https://rdowd.com/abusing-system-administration-for-fun-and-profit-part-1-of-3/))
- Unknown: one MacRumors user saw about 100% CPU for some 12 hours, with no confirmed cause. ([reported](https://forums.macrumors.com/threads/what-are-the-implications-and-consequences-of-executing-kill-9-writeconfig-from-the-console.1889956), not rechecked)

## What it can reach

- **Entitlements:** 15, among them private user data (2), protected system storage (4), security controls (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.manager.access.modify`, `com.apple.private.tcc.manager.check-by-audit-token`

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.scripting`, `com.apple.rootless.storage.Accessibility`, `com.apple.rootless.volume.Preboot`

**Security controls:** `com.apple.private.syspolicy.gatekeeper.settings-management`

**Other:** `com.apple.private.AuthorizationServices`, `com.apple.private.assessment.recording`, `com.apple.private.canmodifysharepointswithoutauthright`, `com.apple.private.coreservices.canaccessanysharedfilelist`, `com.apple.private.netfs.server.control`, `com.apple.private.security.storage-exempt.heritable`, `com.apple.timed`, `com.apple.tzlink.allow`

</details>

## Security history

- [CVE-2015-3673](https://support.apple.com/en-us/HT204942), fixed in OS X Yosemite 10.10.4: An attacker may abuse Directory Utility to gain root privileges. Apple limited the disk location that writeconfig clients may run from.
- [CVE-2015-1130](https://support.apple.com/en-us/HT204659), fixed in OS X Yosemite 10.10.3: A process may gain admin privileges without properly authenticating. Apple names the component Admin Framework, not this process.
- [CVE-2025-43191](https://support.apple.com/en-us/124149), fixed in macOS Sequoia 15.6: An app may be able to cause a denial of service. Apple names the component Admin Framework, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Abusing the Admin Framework for fun and profit](https://rdowd.com/abusing-system-administration-for-fun-and-profit-part-1-of-3/) (rdowd.com, 2026-03-27): Recent look at sysadminctl's use of writeconfig, its entitlements, and file events during account deletion.
2. [Stick that in your (root) Pipe and Smoke it!](https://speakerdeck.com/patrickwardle/stick-that-in-your-root-pipe-and-smoke-it) (Speaker Deck, 2015-08-09): Patrick Wardle's slides on rootpipe and how Apple tightened client checks across two updates.
3. [How to fix rootpipe in Mavericks and call Apple's bullshit bluff about rootpipe fixes](https://reverse.put.as/2015/04/13/how-to-fix-rootpipe-in-mavericks-and-call-apples-bullshit-bluff-about-rootpipe-fixes/) (reverse.put.as, 2015-04-13): Explains the helper's design, clients, and OS X 10.10.3 entitlement check.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss writeconfig

Seen it use too much CPU, or know what is missing here? [Open an issue about writeconfig](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=writeconfig%3A%20&process=writeconfig) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22writeconfig%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/writeconfig.md)
