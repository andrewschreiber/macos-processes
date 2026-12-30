---
name: "FamilyIntents"
summary: "Probably a sandboxed Apple extension that offers Family Sharing actions or data to system features through App Intents, the framework behind Shortcuts and Siri actions."
summary_basis: inferred
path: "/System/Library/ExtensionKit/Extensions/FamilyIntents.appex/Contents/MacOS/FamilyIntents"
kind: app extension
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FamilyIntents

Probably a sandboxed Apple extension that offers Family Sharing actions or data to system features through App Intents, the framework behind Shortcuts and Siri actions.

macOS 15, 26, 27 · Macs and VMs · app extension, runs as logged-in user

[Web page with charts](https://usesour.com/docs/macos/familyintents)

## Is FamilyIntents a virus?

The genuine FamilyIntents is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.family.FamilyIntents"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/ExtensionKit/Extensions/FamilyIntents.appex/Contents/MacOS/FamilyIntents`.

## What does FamilyIntents do?

No public page describing it was found, so this is inferred from its files: an ExtensionKit extension in the system folder that links AppIntents and FamilyCircle and holds a private FamilyCircle entitlement. It has no launchd job, so the system probably starts it on request, and which actions it offers is not known.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Family Sharing.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.05 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 5. They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Other**

- `com.apple.chrono.effectiveContainerBundleIdentifier`
- `com.apple.private.appintents-attribution-override`
- `com.apple.private.appintents.attribution.bundle-identifier`
- `com.apple.private.familycircle`
- `com.apple.security.app-sandbox`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about FamilyIntents](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FamilyIntents%3A%20&process=FamilyIntents) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FamilyIntents%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
