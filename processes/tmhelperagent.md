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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Time Machine, Notification Center |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about TMHelperAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TMHelperAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TMHelperAgent%3A%20&process=TMHelperAgent) |

## What it does

This launchd agent runs in the user's session, not as root, offers the Mach service com.apple.TMHelperAgent.DeliverNotification, holds a private Notification Center entitlement, and links the Time Machine and DiskArbitration frameworks. Apple has no man page for it, so its exact duties are not confirmed.

**History.** A June 2019 list of macOS launch agents includes com.apple.TMHelperAgent and a second job, com.apple.TMHelperAgent.SetupOffer, which is not among those recorded for macOS 27.3. Source: https://pastebin.com/CLaEYyHx

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.timemachine.HelperAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/TimeMachine/TMHelperAgent.app/Contents/MacOS/TMHelperAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Time Machine notifications would probably not appear. (inferred)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 2, among them private user data (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.TMHelperAgent.DeliverNotification`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Other:** `com.apple.private.notificationcenter-system`

</details>

## launchd jobs

- `com.apple.TMHelperAgent` (agent): `/System/Library/LaunchAgents/com.apple.TMHelperAgent.plist`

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

## Discuss TMHelperAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about TMHelperAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=TMHelperAgent%3A%20&process=TMHelperAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22TMHelperAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/tmhelperagent.md)
