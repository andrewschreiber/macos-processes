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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Recovery Assistant (probable link) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about devicerecoveryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22devicerecoveryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=devicerecoveryd%3A%20&process=devicerecoveryd) |

## What it does

This root launchd daemon offers three Mach services (DeviceRecoveryService, DeviceRecoveryEnvironmentService and DeviceRecoveryOverrideService) and has entitlements for system NVRAM and the Update volume. The link to Recovery Assistant, which Apple says can send diagnostic data to Apple, is an inference, because no source found names this process.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.devicerecoveryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/DeviceRecovery.framework/Support/devicerecoveryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Recovery Assistant's automatic diagnosis and repair of startup problems (not confirmed). (inferred)

## What it can reach

- **Entitlements:** 12, among them protected system storage (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.DeviceRecoveryEnvironmentService`, `com.apple.DeviceRecoveryOverrideService`, `com.apple.DeviceRecoveryService`.
- **Network:** Its connections are not documented, but its entitlements suggest it can request MobileAsset downloads and submit diagnostic logs. Apple says Recovery Assistant needs internet access.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.rootless.volume.Update`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`

**Other:** `com.apple.private.CoreAnalytics.ManagementCommands.allow`, `com.apple.private.CoreAnalytics.RolloverEvents.allow`, `com.apple.private.DeviceRecovery.BrainController`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.change-daemon-config`, `com.apple.private.domain-extension`, `com.apple.private.osanalytics.MountPathOverride.allow`, `com.apple.private.osanalytics.SubmitLogs.allow`, `com.apple.private.osanalytics.dre-opt-in.allow`, `com.apple.security.system-groups`

</details>

## launchd jobs

- `com.apple.devicerecoveryd` (daemon): `/System/Library/LaunchDaemons/com.apple.devicerecoveryd.plist`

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
- Its files on disk

## Discuss devicerecoveryd

Seen it use too much CPU, or know what is missing here? [Open an issue about devicerecoveryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=devicerecoveryd%3A%20&process=devicerecoveryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22devicerecoveryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/devicerecoveryd.md)
