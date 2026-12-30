---
name: "com.apple.MobileAsset.DownloadService.Builtin"
summary: "Probably downloads for mobileassetd, which fetches macOS system assets such as Apple Intelligence models, Siri voices and software update parts."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MobileAssetDaemon.framework/Versions/A/XPCServices/com.apple.MobileAsset.DownloadService.Builtin.xpc/Contents/MacOS/com.apple.MobileAsset.DownloadService.Builtin"
kind: XPC service
launchd_labels: []
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.MobileAsset.DownloadService.Builtin

Probably downloads for mobileassetd, which fetches macOS system assets such as Apple Intelligence models, Siri voices and software update parts.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Software Update, Apple Intelligence, Siri voices |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.MobileAsset.DownloadService.Builtin](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileAsset.DownloadService.Builtin%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileAsset.DownloadService.Builtin%3A%20&process=com.apple.MobileAsset.DownloadService.Builtin) |

## What it does

This XPC service sits inside Apple's private MobileAssetDaemon framework. It has entitlements for the protected MobileAsset storage and links Apple's streaming unzip frameworks, so it probably also unpacks what it downloads.

**History.** A diagnostic report from October 4, 2026 shows it running as root on macOS 27.0.1. We found no source for its first appearance.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileAsset.DownloadService.Builtin"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MobileAssetDaemon.framework/Versions/A/XPCServices/com.apple.MobileAsset.DownloadService.Builtin.xpc/Contents/MacOS/com.apple.MobileAsset.DownloadService.Builtin`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.9 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 0.37 s in the first hour after startup |
| Wakeups, idle desktop | 110 in 30 minutes |
| Memory, login screen | 2.7 to 2.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Blocking mobileassetd stops downloads of models, voices and other assets that macOS features need. ([reported](https://kilobat.app/guides/what-is-mobileassetd))
- macOS updates can stall when their staged model downloads cannot reach the server. ([reported](https://github.com/jithin-sabu/purge-app/issues/570))

## Why it gets busy

- A macOS update is downloading, which can include staging Apple Intelligence models. ([reported](https://github.com/jithin-sabu/purge-app/issues/570))
- A configuration profile points model downloads at a dead address, so the service repeatedly logs a stalled download while the system retries. ([reported](https://github.com/jithin-sabu/purge-app/issues/570))
- A fresh macOS virtual machine is still fetching system assets, such as Siri text-to-speech data. ([reported](https://developer.apple.com/forums/thread/830210))

**Normal or not?** In one reported case, repeated \\"\[Progress\]: Stalled\\" log lines and a Software Update total stuck for over 31 minutes meant a blocked download. Once unblocked, staging finished in about 15 minutes.

## What you can do

- If a macOS update stalls and a profile blocks Apple Intelligence model downloads, remove it in Device Management, restart the Mac, then update again. In one report, skipping the restart left the download stuck. **Risk:** Blocked models can download again and use disk space. On a managed Mac, ask the administrator first. ([reported](https://github.com/jithin-sabu/purge-app/issues/570))
- If RemoveMacAI before 1.3.4 set the block, update it, run "removemacai off" again and approve the new profile at least 3 hours before updating macOS. The older workaround was "removemacai revert", restart, update, then "removemacai off". **Risk:** After a revert, macOS may download the removed models again; "removemacai off" after the update removes them. ([reported](https://github.com/omlahore/RemoveMacAI/issues/109))

## What it can reach

- **Entitlements:** 64, among them protected system storage (4), security controls (1), credentials and keys (5), kernel and hardware (3), Network and iCloud (3). They show what it may do, not what it does.
- **Network:** It starts downloads of system assets. In a macOS 27.3 report, nsurlsessiond made the actual connections. We found no Apple list of the servers for this service.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.rootless.storage.MobileAsset`, `com.apple.rootless.storage.MobileAssetDownload`, `com.apple.rootless.volume.Update`

**Security controls:** `com.apple.private.security.bootpolicy.readonly`

**Credentials and keys:** `com.apple.keystore.dsme_access`, `com.apple.keystore.lockassertion`, `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.private.kernel.override-cpumon`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.aps-connection-initiate`, `com.apple.private.network.socket-delegate`, `com.apple.private.networkextension.configuration`

**Other:** `application-identifier`, `com.apple.PerfPowerServices.data-donation`, `com.apple.application-identifier`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.nsurlsession.private.session-bundle-id`, `com.apple.private.CacheDelete`, `com.apple.private.IASInstallerAuthAgent`, `com.apple.private.InstallCoordination.OSModuleOperations`, `com.apple.private.InstallCoordination.allowed`, `com.apple.private.MADownloadService.Client`, `com.apple.private.MobileAsset.ManifestStorageService`, `com.apple.private.STRemoteExtractor.privileged`, `com.apple.private.SZExtractor.privileged`, `com.apple.private.allow-nsurlsession-proxy`, `com.apple.private.apfs.get-graft-info`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.diskimages.kext.user-client-access`, `com.apple.private.exclaves.conclave-host`, `com.apple.private.image4.nonce.propose.mobile-asset`, `com.apple.private.img4.nonce.cryptex1.asset`, `com.apple.private.img4.nonce.cryptex1.mobile-asset.code-install`, `com.apple.private.img4.nonce.cryptex1.mobile-asset.code-load`, `com.apple.private.img4.nonce.pdi`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.mobileassetd.supports-update-volume`, `com.apple.private.mobileassetd.use-daemon-preference-logic`, `com.apple.private.mobileassetd.use-download-dir`, `com.apple.private.mobileinboxupdater.xpc`, `com.apple.private.nsurlsession.impersonate`, `com.apple.private.nsurlsession.set-discretionary-override-value`, `com.apple.private.nsurlsession.set-task-priority`, `com.apple.private.pmap.load-trust-cache`, `com.apple.private.security.AppleImage4.user-client`, `com.apple.private.softwareupdate.preferences`, `com.apple.private.vfs.entitled-reserve-access`, `com.apple.private.vfs.exclave-fs-register`, `com.apple.private.vfs.graftdmg`, `com.apple.runningboard.terminateprocess`, `com.apple.security.attestation.access`, `com.apple.security.exception.files.absolute-path.read`, `com.apple.security.exception.files.absolute-path.read-write`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.spaceattribution.private`, `seatbelt-profiles`

</details>

## Files

- `/System/Library/AssetsV2/`: Holds downloaded system assets, for example com\_apple\_MobileAsset\_UAF\_Siri\_TextToSpeech. ([source](https://developer.apple.com/forums/thread/830210))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Confirmed (\#304): Apple Intelligence download block profile stalls macOS 27.3 Software Update at ~6.43 GB](https://github.com/jithin-sabu/purge-app/issues/570) (GitHub, 2026-12-16): Log timeline of a stalled macOS 27.3 update, with cause and fix.
2. [Software Update stalls on the blocked model downloads during a macOS update](https://github.com/omlahore/RemoveMacAI/issues/109) (GitHub, 2026-10-26): Several users' logs of the same stall, with staging timeouts and the developer's workaround.
3. [What is mobileassetd on a Mac? Why it downloads gigabytes and whether to block it](https://kilobat.app/guides/what-is-mobileassetd) (Kilobat, 2026-11-01): A network monitor vendor on what the parent service downloads and what blocking it stops.
4. [\`mobileassetd\` network activity](https://developer.apple.com/forums/thread/830210) (Apple Developer Forums, 2026-06): For VM image builders: an Apple engineer says there is no central way to wait for all downloads.

## Not known yet

- Result of removing it
- A supported way to turn it off

## Discuss com.apple.MobileAsset.DownloadService.Builtin

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.MobileAsset.DownloadService.Builtin](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.MobileAsset.DownloadService.Builtin%3A%20&process=com.apple.MobileAsset.DownloadService.Builtin) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.MobileAsset.DownloadService.Builtin%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.mobileasset.downloadservice.builtin.md)
