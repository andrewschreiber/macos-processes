---
name: "ContextStoreAgent"
summary: "Probably the per-user agent of Apple's private CoreDuet framework, which handles records of device and app activity for other system features."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreDuetContext.framework/Resources/ContextStoreAgent"
kind: agent
launchd_labels: ["com.apple.ContextStoreAgent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContextStoreAgent

Probably the per-user agent of Apple's private CoreDuet framework, which handles records of device and app activity for other system features.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login, restarted under conditions |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ContextStoreAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContextStoreAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContextStoreAgent%3A%20&process=ContextStoreAgent) |

## What it does

Shipped inside the private CoreDuetContext framework, it is started at load and kept alive by launchd. Its entitlements let it read, write and prune Biome data, reach the CoreDuet knowledge store, and use private Bluetooth, Wi-Fi, battery and Screen Time interfaces, but no Apple description of its exact job was found.

**History.** A list of launchd services generated on macOS 10.15 Catalina includes its launch agent, so it dates from at least that version.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContextStoreAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreDuetContext.framework/Resources/ContextStoreAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 16, among them protected system storage (2), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.SiriInference`, `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware:** `com.apple.private.iokit.batterydataprecise`

**Other:** `com.apple.application-identifier`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.bluetooth.system`, `com.apple.coreduetd.allow`, `com.apple.coreduetd.context`, `com.apple.developer.device-information.user-assigned-device-name`, `com.apple.private.biome.pruner`, `com.apple.private.biome.read-write`, `com.apple.private.biome.writer`, `com.apple.private.corewifi.readonly`, `com.apple.private.memorystatus`, `com.apple.private.screen-time`, `com.apple.private.screen-time-settings`

</details>

## Files

- `~/Library/Application Support/Knowledge/knowledgeC.db`: SQLite database of user activity. One article reports that lsof showed ContextStoreAgent and knowledge-agent holding it open at the same time. It does not state the macOS version. ([source](https://mole.fit/blog/knowledge-agent-high-cpu-mac))

## launchd jobs

- `com.apple.ContextStoreAgent` (agent): `/System/Library/LaunchAgents/com.apple.ContextStoreAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to

## Discuss ContextStoreAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ContextStoreAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContextStoreAgent%3A%20&process=ContextStoreAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContextStoreAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/contextstoreagent.md)
