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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/contextstoreagent)

## Is ContextStoreAgent a virus?

The genuine ContextStoreAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ContextStoreAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreDuetContext.framework/Resources/ContextStoreAgent`.

## What does ContextStoreAgent do?

Shipped inside the private CoreDuetContext framework, it is started at load and kept alive by launchd. Its entitlements let it read, write and prune Biome data, reach the CoreDuet knowledge store, and use private Bluetooth, Wi-Fi, battery and Screen Time interfaces, but no Apple description of its exact job was found.

**Starts.** At login, restarted under conditions.

**History.** A list of launchd services generated on macOS 10.15 Catalina includes its launch agent, so it dates from at least that version.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 6.4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.17 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 16, among them protected system storage (2), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 16 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.SiriInference`
- `com.apple.rootless.storage.coreduet_knowledge_store`

**Kernel and hardware**

- `com.apple.private.iokit.batterydataprecise`

**Other**

- `com.apple.application-identifier`
- `com.apple.avfoundation.allow-system-wide-context`
- `com.apple.bluetooth.system`
- `com.apple.coreduetd.allow`
- `com.apple.coreduetd.context`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.private.biome.pruner`
- `com.apple.private.biome.read-write`
- `com.apple.private.biome.writer`
- `com.apple.private.corewifi.readonly`
- `com.apple.private.memorystatus`
- `com.apple.private.screen-time`
- `com.apple.private.screen-time-settings`

</details>

## Files

- `~/Library/Application Support/Knowledge/knowledgeC.db`: SQLite database of user activity. One article reports that lsof showed ContextStoreAgent and knowledge-agent holding it open at the same time. It does not state the macOS version. ([source](https://mole.fit/blog/knowledge-agent-high-cpu-mac))

## launchd jobs

- `com.apple.ContextStoreAgent` (agent): `/System/Library/LaunchAgents/com.apple.ContextStoreAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ContextStoreAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContextStoreAgent%3A%20&process=ContextStoreAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContextStoreAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
