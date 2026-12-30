---
name: "mlruntimed"
summary: "Probably runs machine learning evaluation tasks for Apple's own features; no man page or public description was found."
summary_basis: inferred
path: "/usr/libexec/mlruntimed"
kind: agent
launchd_labels: ["com.apple.mlruntimed"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mlruntimed

Probably runs machine learning evaluation tasks for Apple's own features; no man page or public description was found.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about mlruntimed](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mlruntimed%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mlruntimed%3A%20&process=mlruntimed) |

## What it does

This per-user launchd agent offers the Mach service com.apple.mlruntime.xpc and links Apple's private MLRuntime, DistributedEvaluation and Trial frameworks. Its entitlements name Photos analysis, speech model training, Siri inference, Biome data and differential privacy services, which shows what it may access, not what it does.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mlruntimed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mlruntimed`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 15. They show what it may do, not what it does.
- **Mach services:** `com.apple.mlruntime.xpc`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.coreduetd.allow`, `com.apple.duet.activityscheduler.allow`, `com.apple.photos.bourgeoisie`, `com.apple.private.biome.read-write`, `com.apple.private.des-service`, `com.apple.private.dprivacyd.allow`, `com.apple.private.dprivacyd.metadata.allow`, `com.apple.private.photoanalysisd.access`, `com.apple.private.speech-model-training`, `com.apple.private.xpc.domain-extension`, `com.apple.proactive.PersonalizationPortrait.Contact`, `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`, `com.apple.siriinferenced`, `com.apple.trial.status.evaluation.mlruntime.allow`

</details>

## launchd jobs

- `com.apple.mlruntimed` (agent): `/System/Library/LaunchAgents/com.apple.mlruntimed.plist`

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
- Its files on disk

## Discuss mlruntimed

Seen it use too much CPU, or know what is missing here? [Open an issue about mlruntimed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mlruntimed%3A%20&process=mlruntimed) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mlruntimed%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mlruntimed.md)
