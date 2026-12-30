---
name: "deviceconfigurationd"
summary: "Stores the configurations that system components define and tells interested processes when they change."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/DeviceConfiguration.framework/Versions/A/deviceconfigurationd"
kind: daemon
launchd_labels: ["com.apple.deviceconfigurationd"]
macos_versions: ["27"]
macos_versions_without: ["13","14","15","26"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# deviceconfigurationd

Stores the configurations that system components define and tells interested processes when they change.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 27. Not in 13, 14, 15, 26 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 27) |
| Discuss | [GitHub issues about deviceconfigurationd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deviceconfigurationd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deviceconfigurationd%3A%20&process=deviceconfigurationd) |

## What it does

launchd runs it as root, with separate Mach services for configuration providers, publishers, consumers and diagnostics; its entitlements refer to a protected system container, probably where it keeps its data. A companion, DeviceConfigurationAgent, has a similar man page covering configurations specified by user components.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.deviceconfigurationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceConfiguration.framework/Versions/A/deviceconfigurationd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- A developer reports that on iPhone and iPad firmware, disabling this job and DeviceConfigurationAgent makes their configuration services unavailable, even on request. The effect on a Mac is not confirmed. ([reported](https://github.com/tiann/iDroid/pull/4110))

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.deviceconfigurationd.consumer`, `com.apple.deviceconfigurationd.consumer.async`, `com.apple.deviceconfigurationd.consumer.private`.

<details><summary>All entitlements</summary>

**Other:** `application-identifier`, `com.apple.private.container.access`, `com.apple.private.security.protected-system-container`

</details>

## launchd jobs

- `com.apple.deviceconfigurationd` (daemon): `/System/Library/LaunchDaemons/com.apple.deviceconfigurationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [fwprep: keep DeviceConfiguration services available on demand](https://github.com/tiann/iDroid/pull/4110) (GitHub, 2026-12-21): Covers iOS, not macOS; discusses a possible but unproven link between the disabled job and a profile install failure.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss deviceconfigurationd

Seen it use too much CPU, or know what is missing here? [Open an issue about deviceconfigurationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deviceconfigurationd%3A%20&process=deviceconfigurationd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deviceconfigurationd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/deviceconfigurationd.md)
