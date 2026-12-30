---
name: "NVMeAgent"
summary: "Lets macOS show notifications about NVMe devices, the solid state storage in many Macs."
summary_basis: documented
path: "/usr/libexec/NVMeAgent"
kind: agent
launchd_labels: ["com.apple.NVMeAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# NVMeAgent

Lets macOS show notifications about NVMe devices, the solid state storage in many Macs.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/nvmeagent)

## Is NVMeAgent a virus?

The genuine NVMeAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.NVMeAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/NVMeAgent`.

## Can I disable NVMeAgent?

- NVMe notifications would probably not appear, possibly including warnings about a failing SSD. (inferred)

## What does NVMeAgent do?

launchd starts it as an agent for the logged-in user; Apple's man page says it is not meant to be run directly, and its one private entitlement is for system notifications. It probably shows Apple's documented SSD alert "Storage in This Mac Needs Service", which appears when the count of bad memory blocks rises, but no source found names it.

**Starts.** On demand.

**Connected with.** Notifications about NVMe devices.

**History.** First appeared in macOS 10.13, per the man page.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.NVMeAgent` (agent): `/System/Library/LaunchAgents/com.apple.NVMeAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about NVMeAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=NVMeAgent%3A%20&process=NVMeAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22NVMeAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
