---
name: "siriusergroundingd"
summary: "Probably a per-user Siri helper that picks out important terms in text, so generative search and Siri can match requests to the user's content."
summary_basis: inferred
path: "/usr/libexec/siriusergroundingd"
kind: agent
launchd_labels: ["com.apple.siriusergroundingd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# siriusergroundingd

Probably a per-user Siri helper that picks out important terms in text, so generative search and Siri can match requests to the user's content.

macOS 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/siriusergroundingd)

## Why it gets busy

- Probably scheduled background work, as it has the com.apple.duetactivityscheduler.allow entitlement and links the BackgroundSystemTasks framework; what it does and how often is not known. (inferred)

## Is siriusergroundingd a virus?

The genuine siriusergroundingd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriusergroundingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/siriusergroundingd`.

## What does siriusergroundingd do?

This launchd agent offers two Mach services under com.apple.generativesearch.server, salienttokenize and salientpostings, links the private SiriSignalsEngine framework, and has entitlements for a private Intelligence Platform permission and its own data container. No Apple documentation or outside description was found, so its exact job is not confirmed.

**Starts.** On demand.

**Connected with.** Siri.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.generativesearch.server.salientpostings`, `com.apple.generativesearch.server.salienttokenize`.

<details><summary>All 3 entitlements</summary>

**Other**

- `com.apple.duetactivityscheduler.allow`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.security.daemon-container`

</details>

## launchd jobs

- `com.apple.siriusergroundingd` (agent): `/System/Library/LaunchAgents/com.apple.siriusergroundingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

How to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about siriusergroundingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriusergroundingd%3A%20&process=siriusergroundingd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriusergroundingd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
