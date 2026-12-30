---
name: "agentmanagerd"
summary: "Probably tracks Apple Intelligence agents or background AI tasks for the logged-in user. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/agentmanagerd"
kind: agent
launchd_labels: ["com.apple.agentmanagerd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# agentmanagerd

Probably tracks Apple Intelligence agents or background AI tasks for the logged-in user. Apple does not document it.

macOS 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/agentmanagerd)

## Is agentmanagerd a virus?

The genuine agentmanagerd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.proactive.agentmanagerd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/agentmanagerd`.

## What does agentmanagerd do?

This per-user launchd agent has separate services for registration, item status, summaries and insights, and links Apple's background task and Apple Intelligence reporting frameworks. Its entitlements let it request model inference, query and add to a generative search index, and read and write Biome, Apple's on-device activity store; which visible feature uses it is not known.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.09 s in the first hour after startup |
| Wakeups, idle desktop | 2 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: contacts, photos.
- **Entitlements:** 22, among them private user data (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.agentmanager`, `com.apple.agentmanager.server.insights`, `com.apple.agentmanager.server.itemStatus`, `com.apple.agentmanager.server.registration`, `com.apple.agentmanager.server.summaries`.
- **Network:** Its entitlements allow outgoing connections; which servers it contacts, and why, is not known.

<details><summary>All 22 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.modelmanager.inference`
- `com.apple.private.biome.read-write`
- `com.apple.private.corepersonalization.client.insights`
- `com.apple.private.corepersonalization.client.workflowExecution`
- `com.apple.private.generativesearch.client.index`
- `com.apple.private.generativesearch.client.search`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.security.daemon-container`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.ts.daemon-container`
- `com.apple.security.ts.tmpdir`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`

</details>

## launchd jobs

- `com.apple.agentmanagerd` (agent): `/System/Library/LaunchAgents/com.apple.agentmanagerd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about agentmanagerd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=agentmanagerd%3A%20&process=agentmanagerd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22agentmanagerd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
