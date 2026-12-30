---
name: "dmd"
summary: "Backs Apple's private DeviceManagement framework, the internal macOS code for managing a device, per its man page."
summary_basis: documented
path: "/usr/libexec/dmd"
kind: agent
launchd_labels: ["com.apple.dmd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# dmd

Backs Apple's private DeviceManagement framework, the internal macOS code for managing a device, per its man page.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | On demand |
| Connected with | Device management (MDM), Configuration profiles |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about dmd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dmd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dmd%3A%20&process=dmd) |

## What it does

The man page calls dmd both a system daemon and a user agent; on macOS 27.3 the launchd job listed here is an agent running as the logged-in user. Its entitlements allow, but do not prove, operations such as installing profiles and managed apps, reading restrictions, setting declarations, locking or erasing the device, and Lost Mode.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.dmd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/dmd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.13 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably requests from other Apple software through the DeviceManagement framework. No source lists the visible effects. (inferred)

## What it can reach

- **Entitlements:** 86, among them protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.dmd`, `com.apple.dmd.emergency-mode`, `com.apple.dmd.policy`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppDataContainers`, `com.apple.rootless.critical`, `com.apple.rootless.storage.dmd`, `com.apple.rootless.storage.remotemanagementd`

**Other:** `com.apple.application-identifier`, `com.apple.avfoundation.allow-system-wide-context`, `com.apple.avfoundation.allows-access-to-device-list`, `com.apple.avfoundation.allows-set-output-device`, `com.apple.dmd-access`, `com.apple.dmd.operation.apply-redemption-code`, `com.apple.dmd.operation.clear-activation-lock-bypass-code`, `com.apple.dmd.operation.clear-device-passcode`, `com.apple.dmd.operation.clear-restrictions-password`, `com.apple.dmd.operation.create-configuration-organization`, `com.apple.dmd.operation.delete-user`, `com.apple.dmd.operation.disable-lost-mode`, `com.apple.dmd.operation.enable-lost-mode`, `com.apple.dmd.operation.enqueue-commands`, `com.apple.dmd.operation.erase-device`, `com.apple.dmd.operation.fetch-activation-lock-bypass-code`, `com.apple.dmd.operation.fetch-applications`, `com.apple.dmd.operation.fetch-available-os-updates`, `com.apple.dmd.operation.fetch-certificates`, `com.apple.dmd.operation.fetch-classroom-instructor-endpoint`, `com.apple.dmd.operation.fetch-device-properties`, `com.apple.dmd.operation.fetch-location`, `com.apple.dmd.operation.fetch-managed-books`, `com.apple.dmd.operation.fetch-organizations`, `com.apple.dmd.operation.fetch-os-update-status`, `com.apple.dmd.operation.fetch-profiles`, `com.apple.dmd.operation.fetch-provisioning-profiles`, `com.apple.dmd.operation.fetch-restrictions`, `com.apple.dmd.operation.fetch-safari-bookmarks`, `com.apple.dmd.operation.fetch-security-information`, `com.apple.dmd.operation.fetch-unlock-token`, `com.apple.dmd.operation.fetch-users`, `com.apple.dmd.operation.install-managed-application`, `com.apple.dmd.operation.install-managed-book`, `com.apple.dmd.operation.install-profile`, `com.apple.dmd.operation.install-provisioning-profile`, `com.apple.dmd.operation.invite-to-volume-purchase-plan`, `com.apple.dmd.operation.lock-device`, `com.apple.dmd.operation.log-out-user`, `com.apple.dmd.operation.open-app`, `com.apple.dmd.operation.open-url`, `com.apple.dmd.operation.play-lost-mode-sound`, `com.apple.dmd.operation.refresh-cellular-plans`, `com.apple.dmd.operation.register-user-agent`, `com.apple.dmd.operation.remove-managed-application`, `com.apple.dmd.operation.remove-managed-book`, `com.apple.dmd.operation.remove-profile`, `com.apple.dmd.operation.remove-protected-profile`, `com.apple.dmd.operation.remove-provisioning-profile`, `com.apple.dmd.operation.request-airplay-mirroring`, `com.apple.dmd.operation.restart-device`, `com.apple.dmd.operation.schedule-os-update`, `com.apple.dmd.operation.schedule-os-update-scan`, `com.apple.dmd.operation.set-app-analytics-enabled`, `com.apple.dmd.operation.set-app-attributes`, `com.apple.dmd.operation.set-app-configuration`, `com.apple.dmd.operation.set-data-roaming-enabled`, `com.apple.dmd.operation.set-declarations`, `com.apple.dmd.operation.set-device-name`, `com.apple.dmd.operation.set-diagnostic-submission-enabled`, `com.apple.dmd.operation.set-maximum-resident-users`, `com.apple.dmd.operation.set-passcode-lock-grace-period`, `com.apple.dmd.operation.set-personal-hotspot-enabled`, `com.apple.dmd.operation.set-user-language`, `com.apple.dmd.operation.set-user-locale`, `com.apple.dmd.operation.set-voice-roaming-enabled`, `com.apple.dmd.operation.shut-down-device`, `com.apple.dmd.operation.stop-airplay-mirroring`, `com.apple.dmd.operation.stop-managing-app`, `com.apple.dmd.operation.stop-managing-books`, `com.apple.dmd.operation.trigger-diagnostics`, `com.apple.dmd.operation.unregister-user-agent`, `com.apple.dmd.operation.validate-applications`, `com.apple.private.accounts.allaccounts`, `com.apple.private.configurationprofiles.readwrite`, `com.apple.private.darwin-notification.restrict-post.fmip.lostmode.enable`, `com.apple.private.managed-settings.effective-read`, `com.apple.private.managedclient.mdmclient-private`, `com.apple.private.safari.can-read-bookmarks`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usage-tracking`, `com.apple.security.application-groups`

</details>

## launchd jobs

- `com.apple.dmd` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.dmd.agent.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [WHAT IS DMD and how did it get on my Mac?](https://forum.dlang.org/post/acygedsyvbhgaztxhhky@forum.dlang.org) (D Programming Language Forum, 2021-11-24): Distinguishes it from the D compiler, also called dmd. Its device enrollment remark is a guess.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss dmd

Seen it use too much CPU, or know what is missing here? [Open an issue about dmd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=dmd%3A%20&process=dmd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22dmd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dmd.md)
