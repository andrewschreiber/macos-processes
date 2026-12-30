---
name: "RapportUIAgent"
summary: "Probably shows windows and prompts for Rapport, Apple's private framework for communication between nearby devices, such as during pairing."
summary_basis: inferred
path: "/System/Library/CoreServices/RapportUIAgent.app/Contents/MacOS/RapportUIAgent"
kind: agent
launchd_labels: ["com.apple.RapportUIAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# RapportUIAgent

Probably shows windows and prompts for Rapport, Apple's private framework for communication between nearby devices, such as during pairing.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about RapportUIAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RapportUIAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RapportUIAgent%3A%20&process=RapportUIAgent) |

## What it does

This launchd agent runs as the logged-in user, offers the Mach service com.apple.RapportUIAgent, and links AppKit and RapportUI, which suggests it can show an interface. Its entitlements cover reading, writing and removing pairing records, being a Rapport client, and device discovery and sessions in Apple's Sharing system; no Apple description was found.

**History.** A list of launchd jobs generated on macOS 10.15 Catalina includes it; when it first appeared is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.RapportUIAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/RapportUIAgent.app/Contents/MacOS/RapportUIAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Rapport's device pairing prompts or windows; no source confirms which features depend on it. (inferred)

## What it can reach

- **Entitlements:** 7, among them credentials and keys (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.RapportUIAgent`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `keychain-access-groups`

**Other:** `com.apple.PairingManager.Read`, `com.apple.PairingManager.RemovePeer`, `com.apple.PairingManager.Write`, `com.apple.rapport.Client`, `com.apple.sharing.DeviceDiscovery`, `com.apple.sharing.Session`

</details>

## launchd jobs

- `com.apple.RapportUIAgent` (agent): `/System/Library/LaunchAgents/com.apple.RapportUIAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss RapportUIAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about RapportUIAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=RapportUIAgent%3A%20&process=RapportUIAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22RapportUIAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/rapportuiagent.md)
