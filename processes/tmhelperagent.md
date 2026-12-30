---
name: "TMHelperAgent"
summary: "Probably shows Time Machine notifications to the logged-in user."
summary_basis: inferred
path: "/System/Library/CoreServices/TimeMachine/TMHelperAgent.app/Contents/MacOS/TMHelperAgent"
kind: agent
launchd_labels: ["com.apple.TMHelperAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# TMHelperAgent

Probably shows Time Machine notifications to the logged-in user.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/tmhelperagent)

## Is TMHelperAgent a virus?

The genuine TMHelperAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.timemachine.HelperAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TimeMachine/TMHelperAgent.app/Contents/MacOS/TMHelperAgent`.

## Can I disable TMHelperAgent?

- Time Machine notifications would probably not appear. (inferred)

## What does TMHelperAgent do?

This launchd agent runs in the user's session, not as root, offers the Mach service com.apple.TMHelperAgent.DeliverNotification, holds a private Notification Center entitlement, and links the Time Machine and DiskArbitration frameworks. Apple has no man page for it, so its exact duties are not confirmed.

**Starts.** On demand.

**Connected with.** Time Machine, Notification Center.

**History.** A June 2019 list of macOS launch agents includes com.apple.TMHelperAgent and a second job, com.apple.TMHelperAgent.SetupOffer, which is not among those recorded for macOS 27.3. Source: https://pastebin.com/CLaEYyHx

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.TMHelperAgent.DeliverNotification`.

<details><summary>All 2 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Other**

- `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.TMHelperAgent` (agent): `/System/Library/LaunchAgents/com.apple.TMHelperAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about TMHelperAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TMHelperAgent%3A%20&process=TMHelperAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TMHelperAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
