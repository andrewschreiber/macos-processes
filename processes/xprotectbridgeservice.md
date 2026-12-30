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

macOS 14, 15, 26, 27 · Macs and VMs · XPC service, runs as root

[Web page with charts](https://usesour.com/docs/macos/xprotectbridgeservice)

## Why it gets busy

- Probably many apps matching Bastion rules. One analyst counted more than 3,000 unique events in 28 days, over half of them clipboard access. ([melomac.com](https://melomac.com/posts/xprotect-behavioral-flop/), inferred)

**Normal or not?** A recorded event is not proof of malware. One analyst's 28-day sample flagged more than 250 unique apps from about 100 developer teams, and much of the activity was routine.

## Is XProtectBridgeService a virus?

The genuine XProtectBridgeService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.XProtectBridgeService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/XprotectFramework.framework/Versions/A/XPCServices/XProtectBridgeService.xpc/Contents/MacOS/XProtectBridgeService`.

## Can I disable XProtectBridgeService?

- Probably, new Bastion events are not saved, so they cannot be reported to Apple or used in a forensic review. ([melomac.com](https://melomac.com/posts/xprotect-behavioral-flop/), inferred)

## What does XProtectBridgeService do?

According to a 2026 analysis by Arnaud Abbati, this XPC service in Apple's private XprotectFramework gets events when the kernel's system policy code reports a violation of a behavior rule (Bastion rule) to syspolicyd and the XProtect/BridgeEngine feature flag is on. A 2024 article on the XProtect behavior system says that it reports events to Apple, but does not block the activity or notify the user.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** XProtect, XProtect Behavior Service (Bastion rules).

**History.** The XProtect behavior system arrived in macOS Ventura; the sources do not say when this service first appeared. Its database moved to a db subfolder in November 2025, which macOS 26.2 made a protected Data Vault. macOS 27 restored read access for root processes with Full Disk Access.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 3, among them protected system storage (1), security controls (2). They show what it may do, not what it does.

<details><summary>All 3 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.xprotect`

**Security controls**

- `com.apple.private.security.syspolicy.provenance`
- `com.apple.private.xprotect.pluginservice`

</details>

## Files

- `/var/protected/xprotect/db/XPdb`: SQLite database of behavior events, kept for about a month. The folder is protected. In macOS 27, a root process with Full Disk Access can read it. ([source](https://melomac.com/posts/xprotect-behavioral-flop/))
- `/var/protected/xprotect/XPdb`: Location of the same database before November 2025. ([source](https://melomac.com/posts/xprotect-behavioral-flop/))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [XProtect behavioral flop](https://melomac.com/posts/xprotect-behavioral-flop/) (melomac.com, 2026-02-04): Traces an event from kernel to database and covers a recording flaw fixed in macOS 26.2.
2. [What do XProtect BehaviourService and Bastion rules do?](https://eclecticlight.co/2024/06/28/what-do-xprotect-behaviourservice-and-bastion-rules-do/) (eclecticlight.co, 2024-06-28): Explains the behavior rules, but does not name this process.

## What is missing

Fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about XProtectBridgeService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=XProtectBridgeService%3A%20&process=XProtectBridgeService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22XProtectBridgeService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
