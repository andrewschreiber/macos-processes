---
name: "messagesescrowd"
summary: "Probably a helper for Apple's Messages app that manages a separate protected store, MessagesEscrow, whose contents Apple has not published."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MessagesEscrow.framework/Daemon/messagesescrowd.xpc/Contents/MacOS/messagesescrowd"
kind: agent
launchd_labels: ["com.apple.messagesescrowd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# messagesescrowd

Probably a helper for Apple's Messages app that manages a separate protected store, MessagesEscrow, whose contents Apple has not published.

macOS 27 · Seen on a Mac, not yet in a VM · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/messagesescrowd)

## Is messagesescrowd a virus?

The genuine messagesescrowd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.messagesescrowd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MessagesEscrow.framework/Daemon/messagesescrowd.xpc/Contents/MacOS/messagesescrowd`.

## What does messagesescrowd do?

This XPC service in the private MessagesEscrow framework is run by launchd as an agent for the logged-in user, with entitlements for the Messages and MessagesEscrow protected storage areas and Apple's hardened process memory protections. It links SwiftData, Apple's database framework, so it probably keeps structured records.

**Starts.** On demand.

**Connected with.** Messages.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.messagesescrowd`.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.Messages`
- `com.apple.private.security.storage.MessagesEscrow`

**Other**

- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`

</details>

## launchd jobs

- `com.apple.messagesescrowd` (agent): `/System/Library/LaunchAgents/com.apple.messagesescrowd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about messagesescrowd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=messagesescrowd%3A%20&process=messagesescrowd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22messagesescrowd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
