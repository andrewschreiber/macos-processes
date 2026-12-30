---
name: "UARPUpdaterServiceDisplay"
summary: "Probably handles firmware updates for Apple displays, such as Studio Display, and logs devices connecting or disconnecting in DFU or recovery mode."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceDisplay.xpc/Contents/MacOS/UARPUpdaterServiceDisplay"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# UARPUpdaterServiceDisplay

Probably handles firmware updates for Apple displays, such as Studio Display, and logs devices connecting or disconnecting in DFU or recovery mode.

| | |
|---|---|
| Kind | XPC service |
| Runs as | \_accessoryupdater |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Apple display firmware updates (probable), Software Update (probable) |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about UARPUpdaterServiceDisplay](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceDisplay%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceDisplay%3A%20&process=UARPUpdaterServiceDisplay) |

## What it does

This XPC service in Apple's private MobileAccessoryUpdater framework has entitlements for accessory updates, OS updates and restore services, and links the SoftwareUpdate and MobileDevice frameworks. The display role is inferred from the name and these links, as no Apple description was found; user logs show it also notices virtual Macs during macOS installation.

**History.** It was present by macOS Sonoma 14.2, and a December 2023 user log shows it running. The version that introduced it is not known.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.uarpupdaterservice.display"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAccessoryUpdater.framework/XPCServices/UARPUpdaterServiceDisplay.xpc/Contents/MacOS/UARPUpdaterServiceDisplay`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.9 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.07 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.1 to 2.2 MB (3 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- This Mac would probably not find or install Apple display firmware updates. (inferred)

## Why it gets busy

**Normal or not?** Log lines such as "Entered:\_AMDFUDeviceConnected" record a device connecting and are not errors in themselves. In reports of failed macOS VM installs, the actual failure was logged separately.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 17, among them private user data (1), kernel and hardware (3). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Kernel and hardware:** `com.apple.iokit.IOPort.TRM.user-access`, `com.apple.iokit.IOPort.user-access `, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.OSUpdate.SUOSUUpdateController`, `com.apple.accessoryupdater.uarp`, `com.apple.private.AuthorizationServices`, `com.apple.private.DeviceSupportUpdater.requestor`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.RemoteServiceDiscovery.allow-sandbox`, `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.RestoreRemoteServices.restoreservice.remote`, `com.apple.private.softwareupdate.preferences`, `com.apple.private.softwareupdated.OSUpdate`, `com.apple.private.storagekitd.statuschange`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.uarpassetmanager.uarp`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss UARPUpdaterServiceDisplay

Seen it use too much CPU, or know what is missing here? [Open an issue about UARPUpdaterServiceDisplay](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=UARPUpdaterServiceDisplay%3A%20&process=UARPUpdaterServiceDisplay) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22UARPUpdaterServiceDisplay%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/uarpupdaterservicedisplay.md)
