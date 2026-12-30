---
name: "inboxupdaterd"
summary: "Probably handles software updates for Macs still sealed in their retail box. Apple does not document it."
summary_basis: inferred
path: "/usr/libexec/inboxupdaterd"
kind: daemon
launchd_labels: ["com.apple.inboxupdaterd"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# inboxupdaterd

Probably handles software updates for Macs still sealed in their retail box. Apple does not document it.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/inboxupdaterd)

## Is inboxupdaterd a virus?

The genuine inboxupdaterd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.inboxupdaterd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/inboxupdaterd`.

## What does inboxupdaterd do?

This Apple daemon runs as root and launchd keeps it alive, so its presence alone does not show that an update is in progress. It links Apple's MobileInBoxUpdate and OSUpdate frameworks, its entitlements also cover software update, restart and NFC, and its exact job on a Mac already in use is not known.

**Starts.** Restarted under conditions.

**History.** Its first appearance is not known. In July 2025, Macworld reported that code in macOS 26 beta 3 suggested a sealed-box update system for Macs, without naming this process.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceBluetoothPeripheral`.
- **Entitlements:** 42, among them private user data (1), protected system storage (1), credentials and keys (2), kernel and hardware (4), Network and iCloud (5). They show what it may do, not what it does.
- **Mach services:** `com.apple.inboxupdaterd`.
- **Network:** No observed connections are documented. Its entitlements and frameworks suggest that it can use Wi-Fi, peer-to-peer Wi-Fi, multicast, Bluetooth and CloudKit, but when is not known.

<details><summary>All 42 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`

**Protected system storage**

- `com.apple.rootless.volume.iSCHardware`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`

**Kernel and hardware**

- `com.apple.private.iokit.assertonlidclose`
- `com.apple.private.iokit.limitedpower-wakerequest`
- `com.apple.private.iokit.soc-limit`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.developer.networking.multicast`
- `com.apple.private.cloudkit.buddyAccess`

**Other**

- `application-identifier`
- `com.apple.bluetooth.softwareupdate`
- `com.apple.bluetooth.system`
- `com.apple.diagnostics.launcher-service`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboard.shutdown`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.hce`
- `com.apple.nfcd.hwmanager`
- `com.apple.private.SoftwareUpdate.Client.DisableBackgroundScan`
- `com.apple.private.SoftwareUpdate.Client.InBoxUpdater`
- `com.apple.private.applesmc.user-access`
- `com.apple.private.corewifi`
- `com.apple.private.corewifi.bssid`
- `com.apple.private.diagnosticscheckupd.launch`
- `com.apple.private.mobileinboxupdater.loopback-server`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.no-sandbox`
- `com.apple.private.softwareupdated.OSUpdate`
- `com.apple.private.xpc.launchd.reboot`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.system-groups`
- `com.apple.security.temporary-exception.files.absolute-path.read-write`
- `com.apple.springboard.homeScreenLayoutAvailability`
- `com.apple.wifi_nan.event_monitor`
- `com.apple.wifip2p.daemon_monitor`
- `com.apple.wifip2pd`

</details>

## launchd jobs

- `com.apple.inboxupdaterd` (daemon): `/System/Library/LaunchDaemons/com.apple.inboxupdaterd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Your next MacBook may come out of the box already up to date–but how?](https://www.macworld.com/article/2843766/your-next-macbook-may-come-out-of-the-box-already-up-to-date-but-how.html) (Macworld, 2025-07-09): Background on sealed-box updates for Macs. It does not name inboxupdaterd, so the connection is inferred.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about inboxupdaterd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=inboxupdaterd%3A%20&process=inboxupdaterd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22inboxupdaterd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
