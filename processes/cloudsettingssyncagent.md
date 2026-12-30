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

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about CloudSettingsSyncAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CloudSettingsSyncAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CloudSettingsSyncAgent%3A%20&process=CloudSettingsSyncAgent) |

## What it does

This Apple launchd agent runs as the logged-in user, and its only listed entitlement is for the iCloud key-value store, which holds small amounts of app data and preferences. It links Apple's private CloudSettings framework, where the sync logic probably lives; no Apple document found explains its job.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CloudSettingsSyncAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/CloudSettingsSyncAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Some system settings would probably stop syncing through iCloud. (inferred)

## What it can reach

- **Entitlements:** 1. They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Other:** `com.apple.developer.ubiquity-kvstore-identifier`

</details>

## launchd jobs

- `com.apple.cloudsettingssyncagent` (agent): `/System/Library/LaunchAgents/com.apple.CloudSettingsSyncAgent.plist`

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

## Discuss CloudSettingsSyncAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about CloudSettingsSyncAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=CloudSettingsSyncAgent%3A%20&process=CloudSettingsSyncAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22CloudSettingsSyncAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cloudsettingssyncagent.md)
