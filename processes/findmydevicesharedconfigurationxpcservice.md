---
name: "FindMyDeviceSharedConfigurationXPCService"
summary: "Probably handles configuration shared between Find My components. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/FindMyDevice.framework/XPCServices/FindMyDeviceSharedConfigurationXPCService.xpc/Contents/MacOS/FindMyDeviceSharedConfigurationXPCService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# FindMyDeviceSharedConfigurationXPCService

Probably handles configuration shared between Find My components. Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Find My, Find My Mac, Apple Account |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about FindMyDeviceSharedConfigurationXPCService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyDeviceSharedConfigurationXPCService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyDeviceSharedConfigurationXPCService%3A%20&process=FindMyDeviceSharedConfigurationXPCService) |

## What it does

This XPC service in Apple's private FindMyDevice framework has no launchd job of its own. Its entitlements cover Apple Account access, paired device records, follow-up notices and the Find My beacon manager, including one named for repairing device access, but their use is not publicly described.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.icloud.FindMyDevice.FindMyDeviceSharedConfigurationXPCService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FindMyDevice.framework/XPCServices/FindMyDeviceSharedConfigurationXPCService.xpc/Contents/MacOS/FindMyDeviceSharedConfigurationXPCService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> See All \> Find My Mac turns off Find My for this Mac and disables Activation Lock. It is not confirmed that this stops the process.

## What it can reach

- **Entitlements:** 13, among them Network and iCloud (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Network and iCloud:** `com.apple.icloud.searchparty.beaconManager.repairdeviceaccess`, `com.apple.icloud.searchpartyd.beaconmanager`

**Other:** `application-identifier`, `com.apple.accounts.appleaccount.fullaccess`, `com.apple.authkit.client.private`, `com.apple.nano.nanoregistry`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.accounts.allaccounts`, `com.apple.private.followup`, `com.apple.private.ndoagent`, `com.apple.private.security.restricted-application-groups`, `com.apple.security.application-groups`, `com.apple.security.temporary-exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss FindMyDeviceSharedConfigurationXPCService

Seen it use too much CPU, or know what is missing here? [Open an issue about FindMyDeviceSharedConfigurationXPCService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=FindMyDeviceSharedConfigurationXPCService%3A%20&process=FindMyDeviceSharedConfigurationXPCService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22FindMyDeviceSharedConfigurationXPCService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/findmydevicesharedconfigurationxpcservice.md)
