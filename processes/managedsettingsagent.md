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

macOS 14, 15, 26, 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/managedsettingsagent)

## Is ManagedSettingsAgent a virus?

The genuine ManagedSettingsAgent is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ManagedSettingsAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/ManagedSettings.framework/Versions/A/ManagedSettingsAgent`.

## Can I disable ManagedSettingsAgent?

- Probably, changes to managed settings would not be saved or reported to software that relies on them. (inferred)

## What does ManagedSettingsAgent do?

This launchd agent ships inside Apple's ManagedSettings framework, which Apple says lets apps, with the user's permission, restrict settings and features such as media, app purchases and passcode settings. Its entitlements to read device configuration data and access remotemanagementd's protected storage class suggest a link to device management, but no source found confirms how the two work together.

**Starts.** On demand.

**Connected with.** Apps that set restrictions through Apple's Managed Settings framework.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.18 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 14, 15, 26, 27. Not in 13
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 4, among them protected system storage (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.ManagedSettingsAgent`, `com.apple.ManagedSettingsAgent.publisher`.

<details><summary>All 4 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.remotemanagementd`

**Network and iCloud**

- `com.apple.private.device-configuration.effective-configuration-ids.read`

**Other**

- `application-identifier`
- `com.apple.private.device-configuration.provider.allowed-provider-ids`

</details>

## launchd jobs

- `com.apple.ManagedSettingsAgent` (agent): `/System/Library/LaunchAgents/com.apple.ManagedSettingsAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ManagedSettingsAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ManagedSettingsAgent%3A%20&process=ManagedSettingsAgent) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ManagedSettingsAgent%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
