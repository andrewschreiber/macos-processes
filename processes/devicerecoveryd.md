---
name: "devicerecoveryd"
summary: "Probably the background service behind Recovery Assistant, the macOS recovery tool that looks for startup problems and tries to repair them. Apple does not document the process itself."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/DeviceRecovery.framework/Support/devicerecoveryd"
kind: daemon
launchd_labels: ["com.apple.devicerecoveryd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# devicerecoveryd

Probably the background service behind Recovery Assistant, the macOS recovery tool that looks for startup problems and tries to repair them. Apple does not document the process itself.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/devicerecoveryd)

## Is devicerecoveryd a virus?

The genuine devicerecoveryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicerecoveryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceRecovery.framework/Support/devicerecoveryd`.

## Can I disable devicerecoveryd?

- Probably Recovery Assistant's automatic diagnosis and repair of startup problems (not confirmed). (inferred)

## What does devicerecoveryd do?

This root launchd daemon offers three Mach services (DeviceRecoveryService, DeviceRecoveryEnvironmentService and DeviceRecoveryOverrideService) and has entitlements for system NVRAM and the Update volume. The link to Recovery Assistant, which Apple says can send diagnostic data to Apple, is an inference, because no source found names this process.

**Starts.** On demand.

**Connected with.** Recovery Assistant (probable link).

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 12, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DeviceRecoveryEnvironmentService`, `com.apple.DeviceRecoveryOverrideService`, `com.apple.DeviceRecoveryService`.
- **Network:** Its connections are not documented, but its entitlements suggest it can request MobileAsset downloads and submit diagnostic logs. Apple says Recovery Assistant needs internet access.

<details><summary>All 12 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.volume.Update`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`

**Other**

- `com.apple.private.CoreAnalytics.ManagementCommands.allow`
- `com.apple.private.CoreAnalytics.RolloverEvents.allow`
- `com.apple.private.DeviceRecovery.BrainController`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.domain-extension`
- `com.apple.private.osanalytics.MountPathOverride.allow`
- `com.apple.private.osanalytics.SubmitLogs.allow`
- `com.apple.private.osanalytics.dre-opt-in.allow`
- `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.devicerecoveryd` (daemon): `/System/Library/LaunchDaemons/com.apple.devicerecoveryd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about devicerecoveryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=devicerecoveryd%3A%20&process=devicerecoveryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22devicerecoveryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
