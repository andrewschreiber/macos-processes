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

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/mlruntimed)

## Is mlruntimed a virus?

The genuine mlruntimed is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mlruntimed"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mlruntimed`.

## What does mlruntimed do?

This per-user launchd agent offers the Mach service com.apple.mlruntime.xpc and links Apple's private MLRuntime, DistributedEvaluation and Trial frameworks. Its entitlements name Photos analysis, speech model training, Siri inference, Biome data and differential privacy services, which shows what it may access, not what it does.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 1.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 15. They show what it may do, not what it does.
- **Mach services:** `com.apple.mlruntime.xpc`.

<details><summary>All 15 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.coreduetd.allow`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.photos.bourgeoisie`
- `com.apple.private.biome.read-write`
- `com.apple.private.des-service`
- `com.apple.private.dprivacyd.allow`
- `com.apple.private.dprivacyd.metadata.allow`
- `com.apple.private.photoanalysisd.access`
- `com.apple.private.speech-model-training`
- `com.apple.private.xpc.domain-extension`
- `com.apple.proactive.PersonalizationPortrait.Contact`
- `com.apple.proactive.PersonalizationPortrait.NamedEntity.readOnly`
- `com.apple.siriinferenced`
- `com.apple.trial.status.evaluation.mlruntime.allow`

</details>

## launchd jobs

- `com.apple.mlruntimed` (agent): `/System/Library/LaunchAgents/com.apple.mlruntimed.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about mlruntimed](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mlruntimed%3A%20&process=mlruntimed) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mlruntimed%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
