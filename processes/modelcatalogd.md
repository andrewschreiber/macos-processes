---
name: "modelcatalogd"
summary: "Keeps the catalog of AI models, adapters and tokenizers that other parts of macOS use."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/ModelCatalogRuntime.framework/Versions/A/modelcatalogd"
kind: daemon
launchd_labels: ["com.apple.modelcatalogd"]
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# modelcatalogd

Keeps the catalog of AI models, adapters and tokenizers that other parts of macOS use.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Apple Intelligence, Apps that use the Foundation Models framework |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about modelcatalogd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22modelcatalogd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=modelcatalogd%3A%20&process=modelcatalogd) |

## What it does

This root launchd daemon answers on the Mach service com.apple.modelcatalog.catalog, which apps using Apple's Foundation Models framework can reach, according to developer reports. Its entitlements cover generative model assets and Apple Intelligence storage.

**History.** The man page is dated June 6, 2022. Developers reported Mach service errors in the macOS 26 and iOS 26 betas in June 2025. No source found says which macOS version first included it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.modelcatalogd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/ModelCatalogRuntime.framework/Versions/A/modelcatalogd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 5.5 MB |
| CPU time, idle desktop | 0.07 s in 30 minutes, 6.55 s in the first hour after startup |
| Wakeups, idle desktop | 27 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably Apple Intelligence features and apps that look up on-device models. (inferred)

## Why it gets busy

**Normal or not?** In the 2025 betas, apps could log sandbox error 159 for com.apple.modelcatalog.catalog. Apple staff called it a known issue in iOS 26 beta 2 and said to disregard it. On macOS 26 beta 2, an Apple engineer saw it while the sample app still worked.

## What you can do

- To see which AI features the catalog reports as available, capture a sysdiagnose and open model\_catalog\_dump.txt in its logs/ModelCatalog folder. **Risk:** Repairs nothing. A sysdiagnose can contain private data, so check it before sharing. ([reported](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167))

## What it can reach

- **Entitlements:** 21, among them protected system storage (4). They show what it may do, not what it does.
- **Mach services:** `com.apple.modelcatalog.catalog`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.AppleIntelligencePlatform`, `com.apple.private.security.storage.FileProvider`, `com.apple.private.security.storage.MobileAssetGenerativeModels`, `com.apple.private.security.storage.os_eligibility.readonly`

**Other:** `com.apple.SystemConfiguration.SCDynamicStore-read-no-fault`, `com.apple.application-identifier`, `com.apple.duet.activityscheduler.allow`, `com.apple.generativeexperiences.FailureTracking`, `com.apple.mkb.usersession.info`, `com.apple.modelcatalog.full-access`, `com.apple.private.assets.accessible-asset-types`, `com.apple.private.assets.bypass-asset-types-check`, `com.apple.private.biome.read-only`, `com.apple.private.biome.writer`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.xpc.launchd.per-user-lookup`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.files.home-relative-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.shared-preference.read-only`, `com.apple.trial.client`

</details>

## Files

- `/System/Library/AssetsV2/locks/com.apple.UnifiedAssetFramework/com.apple.modelcatalog/`: Lock folder for the com.apple.modelcatalog asset set. One user on macOS 27.2.1 found it empty while the model stayed at modelNotReady. No source says that modelcatalogd itself writes here. ([source](https://developer.apple.com/forums/thread/859067))
- `model_catalog_dump.txt (inside a sysdiagnose, logs/ModelCatalog)`: Text dump of feature availability, created by /usr/bin/modelcatalogdump. ([source](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167))

## launchd jobs

- `com.apple.modelcatalogd` (daemon): `/System/Library/LaunchDaemons/com.apple.modelcatalogd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [macOS 27.2.1: Foundation Models stuck at modelNotReady and PCC requests hang (com.apple.modelcatalog asset set never activated](https://developer.apple.com/forums/thread/859067) (Apple Developer Forums, 2026-11): Symptoms and logs for a model asset set that never activates. No replies when checked.
2. [Foundation model sandbox restriction error](https://developer.apple.com/forums/thread/789688) (Apple Developer Forums, 2025-06): Apple staff say the error is a known beta issue and needs no extra entitlements.
3. [macOS beta 2 -SwiftTranscriptionSampleApp not work](https://developer.apple.com/forums/thread/789756) (Apple Developer Forums, 2025-06): The same error on a Mac, with an Apple engineer's test and a user report that beta 3 worked.
4. [Apple-Intelligence-Asset-Removal](https://github.com/beatlemike/Apple-Intelligence-Asset-Removal) (GitHub): Maps the asset set to the foundation models. The script removes models using undocumented Apple interfaces.
5. [IQ check: on-device vs PCC, reading the signals hidden on your Mac](https://community.jamf.com/tech-thoughts-180/iq-check-on-device-vs-pcc-reading-the-signals-hidden-on-your-mac-57167) (Jamf Nation Community, 2025-12-11): Shows admins how to read the catalog dump.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss modelcatalogd

Seen it use too much CPU, or know what is missing here? [Open an issue about modelcatalogd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=modelcatalogd%3A%20&process=modelcatalogd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22modelcatalogd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/modelcatalogd.md)
