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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Siri |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about siriusergroundingd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriusergroundingd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriusergroundingd%3A%20&process=siriusergroundingd) |

## What it does

This launchd agent offers two Mach services under com.apple.generativesearch.server, salienttokenize and salientpostings, links the private SiriSignalsEngine framework, and has entitlements for a private Intelligence Platform permission and its own data container. No Apple documentation or outside description was found, so its exact job is not confirmed.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.siriusergroundingd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/siriusergroundingd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Ran for a short time, gone when we measured |
| Started by launchd | 2 times in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Why it gets busy

- Probably scheduled background work, as it has the com.apple.duetactivityscheduler.allow entitlement and links the BackgroundSystemTasks framework; what it does and how often is not known. (inferred)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** `com.apple.generativesearch.server.salientpostings`, `com.apple.generativesearch.server.salienttokenize`.

<details><summary>All entitlements</summary>

**Other:** `com.apple.duetactivityscheduler.allow`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.security.daemon-container`

</details>

## launchd jobs

- `com.apple.siriusergroundingd` (agent): `/System/Library/LaunchAgents/com.apple.siriusergroundingd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss siriusergroundingd

Seen it use too much CPU, or know what is missing here? [Open an issue about siriusergroundingd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=siriusergroundingd%3A%20&process=siriusergroundingd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22siriusergroundingd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/siriusergroundingd.md)
