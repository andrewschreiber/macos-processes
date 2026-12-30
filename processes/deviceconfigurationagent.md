---
name: "DeviceConfigurationAgent"
summary: "Saves configurations that system components define for the logged-in user, and notifies interested processes when they change."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DeviceConfiguration.framework/Versions/A/DeviceConfigurationAgent"
kind: agent
launchd_labels: ["com.apple.DeviceConfigurationAgent"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DeviceConfigurationAgent

Saves configurations that system components define for the logged-in user, and notifies interested processes when they change.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about DeviceConfigurationAgent](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DeviceConfigurationAgent%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DeviceConfigurationAgent%3A%20&process=DeviceConfigurationAgent) |

## What it does

This launchd agent has separately named Mach services for consumers, providers, a publisher and diagnostics. The man page says configurations follow specifications written by user components, but not which apps or settings use them.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DeviceConfigurationAgent"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceConfiguration.framework/Versions/A/DeviceConfigurationAgent`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.12 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- Dependent processes would probably not get saved configurations or change notices; which features this affects is not known. (inferred)

## What it can reach

- **Entitlements:** 4. They show what it may do, not what it does.
- **Mach services:** 8, for example `com.apple.DeviceConfigurationAgent.consumer`, `com.apple.DeviceConfigurationAgent.consumer.async`, `com.apple.DeviceConfigurationAgent.consumer.private`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.device-configuration.consumer.private`, `com.apple.private.device-configuration.user.private`, `com.apple.private.security.protected-system-container`

</details>

## launchd jobs

- `com.apple.DeviceConfigurationAgent` (agent): `/System/Library/LaunchAgents/com.apple.DeviceConfigurationAgent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss DeviceConfigurationAgent

Seen it use too much CPU, or know what is missing here? [Open an issue about DeviceConfigurationAgent](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DeviceConfigurationAgent%3A%20&process=DeviceConfigurationAgent) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DeviceConfigurationAgent%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deviceconfigurationagent.md)
