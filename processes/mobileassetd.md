---
name: "mobileassetd"
summary: "Downloads and manages assets delivered separately from macOS, such as Siri voices and Apple Intelligence models, and takes part in macOS updates."
summary_basis: reported
path: "/usr/libexec/mobileassetd"
kind: daemon
launchd_labels: ["com.apple.mobileassetd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobileassetd

Downloads and manages assets delivered separately from macOS, such as Siri voices and Apple Intelligence models, and takes part in macOS updates.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mobileassetd)

## Why is mobileassetd using so much CPU?

- A macOS update, when it downloads catalogs and checks a long list of assets. ([eclecticlight.co](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/), reported)
- A new virtual machine still downloading assets, for example Siri text-to-speech. ([developer.apple.com](https://developer.apple.com/forums/thread/830210), reported)
- A profile that redirects Apple Intelligence model downloads to a dead address. The blocked downloads are retried again and again. ([github.com](https://github.com/jithin-sabu/purge-app/issues/570), reported)
- First boot of a new iOS Simulator device, whose own copy downloaded about 1 GB of Siri and speech assets in a December 2026 test. ([github.com](https://github.com/koji-1009/boot-simctl/pull/11), reported)

**Normal or not?** Downloads around a macOS update or on a new system. One user's diagnosis on macOS 27.0.1 says an idle mobileassetd does not by itself show a failed download.

## What you can do

- If a macOS update stalls and a profile blocks Apple Intelligence model downloads, remove it in System Settings \> General \> Device Management, then restart. One user needed both steps to update to 27.3. **Risk:** Blocked models download again and use disk space. On a managed Mac, ask the administrator first. ([github.com](https://github.com/jithin-sabu/purge-app/issues/570), reported)
- Let downloads settle before saving a virtual machine image. An Apple engineer says there is no central way to ensure everything is downloaded. **Risk:** Slower image builds; later boots can still download new assets. ([developer.apple.com](https://developer.apple.com/forums/thread/830210), inferred)

## Is mobileassetd a virus?

The genuine mobileassetd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobileassetd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobileassetd`.

## Can I disable mobileassetd?

- Siri voices, Apple Intelligence models and similar assets would probably not download or update. (inferred)
- macOS updates would probably stall or fail, because softwareupdated waits for its asset check. ([eclecticlight.co](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/), inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does mobileassetd do?

An Apple engineer says it basically just handles requests, so other parts of macOS decide what is needed. It runs as root, launchd keeps it alive, and its job also registers services for push notifications and cache deletion.

**Starts.** Restarted under conditions.

**Connected with.** Software Update, Siri and its voices, Apple Intelligence, Quick Look, iOS Simulator (runs its own copy).

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 11 MB |
| CPU time, idle desktop | 0.01 s in 30 minutes, 11.36 s in the first hour after startup |
| Wakeups, idle desktop | 65 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 4.5 to 4.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 67, among them protected system storage (4), security controls (1), credentials and keys (5), kernel and hardware (3), Network and iCloud (3). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.aps.mobileassetd`, `com.apple.mobileasset.autoasset`, `com.apple.mobileassetd`.
- **Network:** A January 2023 log study shows it fetching an asset catalog from mesu.apple.com, which Apple lists for software update catalogs on TCP ports 443 and 80.

<details><summary>All 67 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.rootless.storage.MobileAsset`
- `com.apple.rootless.storage.MobileAssetDownload`
- `com.apple.rootless.volume.Update`

**Security controls**

- `com.apple.private.security.bootpolicy.readonly`

**Credentials and keys**

- `com.apple.keystore.dsme_access`
- `com.apple.keystore.lockassertion`
- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.private.kernel.override-cpumon`
- `com.apple.security.iokit-user-client-class`

**Network and iCloud**

- `com.apple.private.aps-connection-initiate`
- `com.apple.private.network.socket-delegate`
- `com.apple.private.networkextension.configuration`

**Other**

- `allow-softwareupdated`
- `application-identifier`
- `com.apple.PerfPowerServices.data-donation`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.AppleVirtualPlatformHostInfo`
- `com.apple.private.CacheDelete`
- `com.apple.private.IASInstallerAuthAgent`
- `com.apple.private.InstallCoordination.OSModuleOperations`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.MADownloadService.Client`
- `com.apple.private.MobileAsset.ManifestStorageService`
- `com.apple.private.STRemoteExtractor.privileged`
- `com.apple.private.SZExtractor.privileged`
- `com.apple.private.allow-nsurlsession-proxy`
- `com.apple.private.apfs.get-graft-info`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.diskimages.kext.user-client-access`
- `com.apple.private.domain-extension`
- `com.apple.private.exclaves.conclave-host`
- `com.apple.private.image4.nonce.propose.mobile-asset`
- `com.apple.private.img4.nonce.cryptex1.asset`
- `com.apple.private.img4.nonce.cryptex1.mobile-asset.code-install`
- `com.apple.private.img4.nonce.cryptex1.mobile-asset.code-load`
- `com.apple.private.img4.nonce.pdi`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.mobileassetd.supports-update-volume`
- `com.apple.private.mobileassetd.use-daemon-preference-logic`
- `com.apple.private.mobileassetd.use-download-dir`
- `com.apple.private.mobileinboxupdater.xpc`
- `com.apple.private.nsurlsession.impersonate`
- `com.apple.private.nsurlsession.set-discretionary-override-value`
- `com.apple.private.nsurlsession.set-task-priority`
- `com.apple.private.pmap.load-trust-cache`
- `com.apple.private.security.AppleImage4.user-client`
- `com.apple.private.softwareupdate.preferences`
- `com.apple.private.vfs.entitled-reserve-access`
- `com.apple.private.vfs.exclave-fs-register`
- `com.apple.private.vfs.graftdmg`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.spaceattribution.private`
- `seatbelt-profiles`

</details>

## Files

- `/System/Library/AssetsV2/`: Downloaded assets, one folder per type, for example com\_apple\_MobileAsset\_UAF\_Siri\_TextToSpeech. ([source](https://developer.apple.com/forums/thread/830210))
- `/System/Library/AssetsV2/com_apple_MobileAsset_MacSoftwareUpdate/`: Held the main macOS update during download on macOS 26. ([source](https://eclecticlight.co/2026/03/18/how-macos-26-tahoe-updates-4-download-preparation-and-installation/))
- `/Library/Managed Preferences/com.apple.MobileAsset.plist`: Exists when a profile sets MobileAsset preferences. One third-party profile used it to redirect model downloads. ([source](https://github.com/jithin-sabu/purge-app/issues/570))

## launchd jobs

- `com.apple.mobileassetd` (daemon): `/System/Library/LaunchDaemons/com.apple.mobileassetd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Confirmed (\#304): Apple Intelligence download block profile stalls macOS 27.3 Software Update at ~6.43 GB](https://github.com/jithin-sabu/purge-app/issues/570) (GitHub, 2026-12-16): Log evidence of blocked model downloads stalling an update, and the fix.
2. [Stop asset downloads by default and build a missing dyld cache before boot](https://github.com/koji-1009/boot-simctl/pull/11) (GitHub, 2026-12-05): Measures iOS Simulator asset downloads, boot time and CPU with its copy stopped and running.
3. [Demonstrating causal connections using the log](https://eclecticlight.co/2023/01/20/demonstrating-causal-connections-using-the-log/) (The Eclectic Light Company, 2023-01-20): Traces a catalog download in the log to a Quick Look request.
4. [How macOS 26 Tahoe updates: 3 Catalogues and preparing to download](https://eclecticlight.co/2026/03/09/how-macos-26-tahoe-updates-3-catalogues-and-preparing-to-download/) (The Eclectic Light Company, 2026-03-09): Follows an update's log and shows where the asset check fits.
5. [\`mobileassetd\` network activity](https://developer.apple.com/forums/thread/830210) (Apple Developer Forums, 2026-06): An Apple engineer on whether a VM image build can wait for downloads to finish.

## What is missing

A supported way to turn it off.

Do you know more, or did you see it misbehave? [Open an issue about mobileassetd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobileassetd%3A%20&process=mobileassetd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobileassetd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
