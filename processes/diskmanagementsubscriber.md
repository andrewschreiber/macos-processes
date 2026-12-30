---
name: "DiskManagementSubscriber"
summary: "Applies an organization's external and network storage rules on a managed Mac, and reports whether FileVault is on."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/DiskManagementSubscriber.xpc/Contents/MacOS/DiskManagementSubscriber"
kind: XPC service
launchd_labels: []
macos_versions: ["14","15","26","27"]
macos_versions_without: ["13"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DiskManagementSubscriber

Applies an organization's external and network storage rules on a managed Mac, and reports whether FileVault is on.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_rmd |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Declarative device management, External storage restrictions, Network storage restrictions, FileVault status reporting |
| macOS versions | 14, 15, 26, 27. Not in 13 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about DiskManagementSubscriber](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DiskManagementSubscriber%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DiskManagementSubscriber%3A%20&process=DiskManagementSubscriber) |

## What it does

It is an XPC service in Apple's private RemoteManagement framework, part of declarative device management. Published macOS Sequoia logs show it applying com.apple.configuration.diskmanagement.settings in device scope and processing the status item diskmanagement.filevault.enabled.

**History.** Apple lists the FileVault enabled status item for macOS 14.0 and later, and the disk management settings configuration for 15.0 and later. The process appears in Sequoia logs published in August 2025.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.remotemanagement.DiskManagementSubscriber"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/RemoteManagement.framework/XPCServices/DiskManagementSubscriber.xpc/Contents/MacOS/DiskManagementSubscriber`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- New or changed storage rules from device management would probably not be applied. (inferred)
- The FileVault status would probably not be updated for device management. (inferred)

## Why it gets busy

- Processing a disk management settings configuration. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))
- Processing the FileVault enabled status item. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

**Normal or not?** In published Sequoia logs, each pass has matching "starting processing" and "finished processing" lines for DiskManagementSubscriber.

## What you can do

- If USB drives do not mount on a managed Mac, ask the administrator whether ExternalStorage is set to ReadOnly, which blocks writable drives. Removing the configuration restored mounting for one admin. **Risk:** Lifts the organization's storage restriction. ([reported](https://community.jamf.com/general-discussions-2/blueprint-using-disk-management-policy-payload-does-not-allow-external-usb-drives-to-mount-57494))
- To see what it processed, run: /usr/bin/log show --predicate 'subsystem=="com.apple.remotemanagementd"' --info --last 10m **Risk:** Only reads logs, but check the output for management details before sharing. ([reported](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/))

## What it can reach

- **Entitlements:** 3, among them protected system storage (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.ManagedConfigurationFiles`

**Other:** `com.apple.application-identifier`, `com.apple.private.remotemanagement.subscriber`

</details>

## Files

- `/private/var/db/ManagedConfigurationFiles/DiskManagement/DiskManagement_Settings.plist`: Holds the storage restrictions on a managed Mac. An admin posted this path; that this process writes the file is inferred from its entitlement and logs. ([source](https://community.jamf.com/general-discussions-2/blueprint-using-disk-management-policy-payload-does-not-allow-external-usb-drives-to-mount-57494))

## Management profile keys

- `com.apple.configuration.diskmanagement.settings`: Carries disk management settings. Needs macOS 15 or later and a supervised or local enrollment; multiple configurations are combined. ([source](https://developer.apple.com/documentation/devicemanagement/diskmanagementsettings.md))
- `Restrictions.ExternalStorage`: Allowed, ReadOnly or Disallowed. ReadOnly mounts only inherently read-only media, not writable drives. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/diskmanagement.settings.yaml))
- `Restrictions.NetworkStorage`: Allowed, ReadOnly or Disallowed. ReadOnly mounts only read-only shares, not read-write ones. ([source](https://raw.githubusercontent.com/apple/device-management/release/declarative/declarations/configurations/diskmanagement.settings.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Reading DDM logging on macOS Sequoia](https://derflounder.wordpress.com/2025/08/19/reading-ddm-logging-on-macos-sequoia/) (Der Flounder, 2025-08-19): Shows real log lines from this process and the command to find them.
2. [Blueprint using disk management policy payload does not allow external USB drives to mount](https://community.jamf.com/general-discussions-2/blueprint-using-disk-management-policy-payload-does-not-allow-external-usb-drives-to-mount-57494) (Jamf Nation, 2026-01-21): Several admins find that ReadOnly stops USB drives from mounting. Covers the configuration, not the process by name.

## Not known yet

- Result of removing it
- A supported way to turn it off
- What it connects to

## Discuss DiskManagementSubscriber

Seen it use too much CPU, or know what is missing here? [Open an issue about DiskManagementSubscriber](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DiskManagementSubscriber%3A%20&process=DiskManagementSubscriber) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DiskManagementSubscriber%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/diskmanagementsubscriber.md)
