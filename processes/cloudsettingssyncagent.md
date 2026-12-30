---
name: "CloudSettingsSyncAgent"
summary: "Probably syncs some system settings between a user's Apple devices through iCloud; which ones is not known."
summary_basis: inferred
path: "/System/Library/CoreServices/CloudSettingsSyncAgent"
kind: agent
launchd_labels: ["com.apple.cloudsettingssyncagent"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# CloudSettingsSyncAgent

Probably syncs some system settings between a user's Apple devices through iCloud; which ones is not known.

macOS 13 to 27 · Not seen running yet · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/cloudsettingssyncagent)

## Is CloudSettingsSyncAgent a virus?

The genuine CloudSettingsSyncAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CloudSettingsSyncAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CloudSettingsSyncAgent`.

## Can I disable CloudSettingsSyncAgent?

- Some system settings would probably stop syncing through iCloud. (inferred)

## What does CloudSettingsSyncAgent do?

This Apple launchd agent runs as the logged-in user, and its only listed entitlement is for the iCloud key-value store, which holds small amounts of app data and preferences. It links Apple's private CloudSettings framework, where the sync logic probably lives; no Apple document found explains its job.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All 1 entitlement</summary>

**Other**

- `com.apple.developer.ubiquity-kvstore-identifier`

</details>

## launchd jobs

- `com.apple.cloudsettingssyncagent` (agent): `/System/Library/LaunchAgents/com.apple.CloudSettingsSyncAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about CloudSettingsSyncAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CloudSettingsSyncAgent%3A%20&process=CloudSettingsSyncAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CloudSettingsSyncAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
