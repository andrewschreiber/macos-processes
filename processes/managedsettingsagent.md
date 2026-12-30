---
name: "ManagedSettingsAgent"
summary: "Stores the managed settings in effect for the logged-in user and notifies other software when they change."
summary_basis: documented
path: "/System/Library/Frameworks/ManagedSettings.framework/Versions/A/ManagedSettingsAgent"
kind: agent
launchd_labels: ["com.apple.ManagedSettingsAgent"]
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ManagedSettingsAgent

Stores the managed settings in effect for the logged-in user and notifies other software when they change.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Apps that set restrictions through Apple's Managed Settings framework |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about ManagedSettingsAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedSettingsAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedSettingsAgent%3A%20&process=ManagedSettingsAgent) |

## What it does

This launchd agent ships inside Apple's ManagedSettings framework, which Apple says lets apps, with the user's permission, restrict settings and features such as media, app purchases and passcode settings. Its entitlements to read device configuration data and access remotemanagementd's protected storage class suggest a link to device management, but no source found confirms how the two work together.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ManagedSettingsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ManagedSettings.framework/Versions/A/ManagedSettingsAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably, changes to managed settings would not be saved or reported to software that relies on them. (inferred)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ManagedSettingsAgent`, `com.apple.ManagedSettingsAgent.publisher`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud:** `com.apple.private.device-configuration.effective-configuration-ids.read`

**Other:** `application-identifier`, `com.apple.private.device-configuration.provider.allowed-provider-ids`

</details>

## launchd jobs

- `com.apple.ManagedSettingsAgent` (agent): `/System/Library/LaunchAgents/com.apple.ManagedSettingsAgent.plist`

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

## Discuss ManagedSettingsAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about ManagedSettingsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedSettingsAgent%3A%20&process=ManagedSettingsAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedSettingsAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/managedsettingsagent.md)
