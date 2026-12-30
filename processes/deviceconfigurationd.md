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

macOS 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/deviceconfigurationd)

## Is deviceconfigurationd a virus?

The genuine deviceconfigurationd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.deviceconfigurationd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceConfiguration.framework/Versions/A/deviceconfigurationd`.

## Can I disable deviceconfigurationd?

- A developer reports that on iPhone and iPad firmware, disabling this job and DeviceConfigurationAgent makes their configuration services unavailable, even on request. The effect on a Mac is not confirmed. ([github.com](https://github.com/tiann/iDroid/pull/4110), reported)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does deviceconfigurationd do?

launchd runs it as root, with separate Mach services for configuration providers, publishers, consumers and diagnostics; its entitlements refer to a protected system container, probably where it keeps its data. A companion, DeviceConfigurationAgent, has a similar man page covering configurations specified by user components.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 to 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 27. Not in 13, 14, 15, 26
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 27)

## What it can reach

- **Entitlements:** 3. They show what it may do, not what it does.
- **Mach services:** 9, for example `com.apple.deviceconfigurationd.consumer`, `com.apple.deviceconfigurationd.consumer.async`, `com.apple.deviceconfigurationd.consumer.private`.

<details><summary>All 3 entitlements</summary>

**Other**

- `application-identifier`
- `com.apple.private.container.access`
- `com.apple.private.security.protected-system-container`

</details>

## launchd jobs

- `com.apple.deviceconfigurationd` (daemon): `/System/Library/LaunchDaemons/com.apple.deviceconfigurationd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [fwprep: keep DeviceConfiguration services available on demand](https://github.com/tiann/iDroid/pull/4110) (GitHub, 2026-12-21): Covers iOS, not macOS; discusses a possible but unproven link between the disabled job and a profile install failure.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about deviceconfigurationd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=deviceconfigurationd%3A%20&process=deviceconfigurationd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22deviceconfigurationd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
