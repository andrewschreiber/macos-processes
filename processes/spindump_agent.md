---
name: "spindump_agent"
summary: "Helper agent for spindump, which records what apps were doing when they hung. Only spindump is meant to use it."
summary_basis: documented
path: "/usr/libexec/spindump_agent"
kind: agent
launchd_labels: ["com.apple.spindump_agent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# spindump\_agent

Helper agent for spindump, which records what apps were doing when they hung. Only spindump is meant to use it.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/spindump_agent)

## Why it gets busy

- Probably when an unresponsive app is force quit, because spindump then creates a report. ([keith.github.io](https://keith.github.io/xcode-man-pages/spindump.8.html), inferred)

## Is spindump\_agent a virus?

The genuine spindump\_agent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.spindump_agent"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/spindump_agent`.

## Can I disable spindump\_agent?

- Probably spindump's dialog after a force quit, which offers to show details or send a report to Apple. ([keith.github.io](https://keith.github.io/xcode-man-pages/spindump.8.html), inferred)

## What does spindump\_agent do?

Started by launchd as the logged-in user, it offers the Mach service com.apple.spinreporteragent. It probably handles the work that needs the user's session, such as spindump's dialog, but Apple does not spell out this split.

**Starts.** On demand.

**Connected with.** Force Quit of unresponsive apps, Hang reports (spindump).

**History.** Its man page is dated February 23, 2011.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** none.
- **Mach services:** `com.apple.spinreporteragent`.

## Files

- `/Library/Logs/DiagnosticReports/`: Where spindump stores its reports. No source says that the agent itself writes here. ([source](https://keith.github.io/xcode-man-pages/spindump.8.html))

## launchd jobs

- `com.apple.spindump_agent` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.spindump_agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [spindump(8) System Manager's Manual](https://keith.github.io/xcode-man-pages/spindump.8.html) (keith.github.io, 2016-04-19): Mirror of Apple's spindump man page, with options and report locations.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about spindump\_agent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=spindump_agent%3A%20&process=spindump_agent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22spindump_agent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
