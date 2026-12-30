---
name: "SafeEjectGPUAgent"
summary: "Probably the per-user helper for the menu bar item that safely disconnects an external GPU (eGPU)."
summary_basis: inferred
path: "/System/Library/CoreServices/Menu Extras/SafeEjectGPUExtra.menu/Contents/MacOS/SafeEjectGPUAgent"
kind: agent
launchd_labels: ["com.apple.SafeEjectGPUAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# SafeEjectGPUAgent

Probably the per-user helper for the menu bar item that safely disconnects an external GPU (eGPU).

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/safeejectgpuagent)

## What you can do

- To see which apps still hold references to an eGPU, use the SafeEjectGPU tool's apps command. **Risk:** None for listing apps. The tool's Eject command can quit and relaunch, or force-quit, apps that use the eGPU, so unsaved work may be at risk. ([manp.gs](https://manp.gs/mac/8/SafeEjectGPU), documented)

## Is SafeEjectGPUAgent a virus?

The genuine SafeEjectGPUAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.SafeEjectGPUAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Menu Extras/SafeEjectGPUExtra.menu/Contents/MacOS/SafeEjectGPUAgent`.

## Can I disable SafeEjectGPUAgent?

- The eGPU menu bar item or its safe-to-unplug notice may not appear. (inferred)

## What does SafeEjectGPUAgent do?

This launchd agent sits inside the SafeEjectGPUExtra.menu bundle, and its notification entitlements suggest that it posts system notifications, probably about eGPU disconnects. No Apple page found names it, so its exact role is not confirmed.

**Starts.** On demand.

**Connected with.** External graphics processors (eGPU), eGPU menu bar item.

**History.** The related SafeEjectGPU command-line tool first appeared in macOS 10.13.4, per its man page; no source found dates this agent. Apple says eGPUs require an Intel Mac.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.developer.notificationcenter-identifiers`
- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.SafeEjectGPUAgent` (agent): `/System/Library/LaunchAgents/com.apple.SafeEjectGPUAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [SafeEjectGPU(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/SafeEjectGPU.8.html) (keith.github.io, 2018-01-22): Man page for the command-line tool: eject stages, app policies and listing apps. It does not name the agent.
2. [Handling external GPU additions and removals](https://developer.apple.com/documentation/metal/handling-external-gpu-additions-and-removals.md) (developer.apple.com): Apple's steps for a safe eGPU disconnect and how apps can block it. It does not name the agent.

## What is missing

Why it gets busy, how to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about SafeEjectGPUAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=SafeEjectGPUAgent%3A%20&process=SafeEjectGPUAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22SafeEjectGPUAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
