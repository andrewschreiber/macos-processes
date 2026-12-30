---
name: "IMAutomaticHistoryDeletionAgent"
summary: "Probably removes old Messages conversations and attachments when \"Keep messages\" is not Forever. No Apple page naming it was found."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/IMDPersistence.framework/IMAutomaticHistoryDeletionAgent.app/Contents/MacOS/IMAutomaticHistoryDeletionAgent"
kind: agent
launchd_labels: ["com.apple.imautomatichistorydeletionagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# IMAutomaticHistoryDeletionAgent

Probably removes old Messages conversations and attachments when "Keep messages" is not Forever. No Apple page naming it was found.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Messages, Keep messages setting in Messages |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about IMAutomaticHistoryDeletionAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMAutomaticHistoryDeletionAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMAutomaticHistoryDeletionAgent%3A%20&process=IMAutomaticHistoryDeletionAgent) |

## What it does

It is a launchd agent from the private framework IMDPersistence, runs as the logged-in user, and has entitlements for the Messages database and protected Messages storage. The link to the "Keep messages" setting is inferred from its name and entitlements.

**History.** The job name appears in an iOS Simulator log from January 2016; the inframac service list records it on macOS in 15.8.2 or earlier.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.IMAutomaticHistoryDeletionAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/IMDPersistence.framework/IMAutomaticHistoryDeletionAgent.app/Contents/MacOS/IMAutomaticHistoryDeletionAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably automatic removal, so messages could outlast the "Keep messages" period. (inferred)

**Supported way to turn it off.** Messages \> Settings \> General \> Keep messages: Forever turns off automatic removal of conversations. That this leaves the process with no work is inferred.

## Why it gets busy

- Probably when a shorter "Keep messages" period is chosen and many old conversations and attachments must be removed. (inferred)

## What you can do

- If old messages disappear, set Messages \> Settings \> General \> "Keep messages" to Forever. Apple says any other option removes conversations automatically after the chosen period. **Risk:** Conversations and attachments are no longer removed automatically. Deleted items are recoverable from View \> Recently Deleted for up to 30 days. ([documented](https://support.apple.com/guide/messages/icht1035/mac))

## What it can reach

- **Entitlements:** 9, among them protected system storage (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.Messages`, `com.apple.private.security.storage.MessagesEscrow`

**Other:** `application-identifier`, `com.apple.CommCenter.fine-grained`, `com.apple.private.attribution.implicitly-assumed-identity`, `com.apple.private.imcore.imagent`, `com.apple.private.imcore.imdpersistence.database-access`, `com.apple.private.mobileinstall.allowedSPI`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Files

- `~/Library/Messages`: The user's Messages database and attachments; that this process works on them is inferred from its entitlements.

## launchd jobs

- `com.apple.imautomatichistorydeletionagent` (agent): `/System/Library/LaunchAgents/com.apple.imautomatichistorydeletionagent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [com.apple.imautomatichistorydeletionagent - inframac](https://inframac.run/services/com.apple.imautomatichistorydeletionagent) (inframac.run, 2026-12-30): Lists how the job starts, its macOS versions, and the general rule on stopping services while SIP is on.
2. [System log with iOS Simulator launchd errors](https://gist.github.com/Rajneesh360Logica/0260270c25348ecf102c) (gist.github.com, 2016-01-13): Raw log of the simulator's copy failing to start about every 10 seconds, with no explanation or fix.

## Not known yet

- Result of removing it
- How to tell normal work from a problem
- What it connects to

## Discuss IMAutomaticHistoryDeletionAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about IMAutomaticHistoryDeletionAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=IMAutomaticHistoryDeletionAgent%3A%20&process=IMAutomaticHistoryDeletionAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22IMAutomaticHistoryDeletionAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/imautomatichistorydeletionagent.md)
