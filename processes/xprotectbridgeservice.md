---
name: "XProtectBridgeService"
summary: "Writes suspicious app behavior, passed on by syspolicyd, to a local database for XProtect, the malware protection in macOS."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XProtectBridgeService.xpc/Contents/MacOS/XProtectBridgeService"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# XProtectBridgeService

Writes suspicious app behavior, passed on by syspolicyd, to a local database for XProtect, the malware protection in macOS.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | XProtect, XProtect Behavior Service (Bastion rules) |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about XProtectBridgeService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectBridgeService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectBridgeService%3A%20&process=XProtectBridgeService) |

## What it does

According to a 2026 analysis by Arnaud Abbati, this XPC service in Apple's private XprotectFramework gets events when the kernel's system policy code reports a violation of a behavior rule (Bastion rule) to syspolicyd and the XProtect/BridgeEngine feature flag is on. A 2024 article on the XProtect behavior system says that it reports events to Apple, but does not block the activity or notify the user.

**History.** The XProtect behavior system arrived in macOS Ventura; the sources do not say when this service first appeared. Its database moved to a db subfolder in November 2025, which macOS 26.2 made a protected Data Vault. macOS 27 restored read access for root processes with Full Disk Access.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.XProtectBridgeService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XProtectBridgeService.xpc/Contents/MacOS/XProtectBridgeService`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, new Bastion events are not saved, so they cannot be reported to Apple or used in a forensic review. ([inferred](https://melomac.com/posts/xprotect-behavioral-flop/))

## Why it gets busy

- Probably many apps matching Bastion rules. One analyst counted more than 3,000 unique events in 28 days, over half of them clipboard access. ([inferred](https://melomac.com/posts/xprotect-behavioral-flop/))

**Normal or not?** A recorded event is not proof of malware. One analyst's 28-day sample flagged more than 250 unique apps from about 100 developer teams, and much of the activity was routine.

## What it can reach

- **Entitlements:** 3, among them protected system storage (1), security controls (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.xprotect`

**Security controls:** `com.apple.private.security.syspolicy.provenance`, `com.apple.private.xprotect.pluginservice`

</details>

## Files

- `/var/protected/xprotect/db/XPdb`: SQLite database of behavior events, kept for about a month. The folder is protected. In macOS 27, a root process with Full Disk Access can read it. ([source](https://melomac.com/posts/xprotect-behavioral-flop/))
- `/var/protected/xprotect/XPdb`: Location of the same database before November 2025. ([source](https://melomac.com/posts/xprotect-behavioral-flop/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [XProtect behavioral flop](https://melomac.com/posts/xprotect-behavioral-flop/) (melomac.com, 2026-02-04): Traces an event from kernel to database and covers a recording flaw fixed in macOS 26.2.
2. [What do XProtect BehaviourService and Bastion rules do?](https://eclecticlight.co/2024/06/28/what-do-xprotect-behaviourservice-and-bastion-rules-do/) (eclecticlight.co, 2024-06-28): Explains the behavior rules, but does not name this process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to

## Discuss XProtectBridgeService

Seen it use too much CPU, or know what is missing here? [Open an issue about XProtectBridgeService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectBridgeService%3A%20&process=XProtectBridgeService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectBridgeService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/xprotectbridgeservice.md)
