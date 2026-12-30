---
name: "bird"
summary: "bird syncs iCloud Drive documents between the Mac and iCloud, including the Desktop and Documents folders if you sync them."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/iCloudDriveCore.framework/Versions/A/Support/bird"
kind: agent
launchd_labels: ["com.apple.bird"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# bird

bird syncs iCloud Drive documents between the Mac and iCloud, including the Desktop and Documents folders if you sync them.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/bird)

## Why is bird using so much CPU?

- Files are downloading from iCloud Drive. Log analysis from 2018 found bird and cloudd do most of that work. ([eclecticlight.co](https://eclecticlight.co/2018/04/04/inside-icloud-drive-downloading/), reported)
- Added or changed files are uploading to iCloud Drive. ([eclecticlight.co](https://eclecticlight.co/2023/07/17/how-does-icloud-work-plus-a-new-version-of-cirrus/), reported)
- Sync or downloads have stalled. One user on macOS 15.5 reported sustained high CPU use with failed iCloud Drive downloads. ([developer.apple.com](https://developer.apple.com/forums/thread/789269), reported)

## What you can do

- Move files that seem stuck to a local folder, let the rest finish syncing, then move them back one at a time, waiting for each to sync. The source gives this for Macs with Desktop & Documents Folders turned off. **Risk:** Files you move out leave iCloud Drive on your other devices until put back. Keep a separate copy first. ([eclecticlight.co](https://eclecticlight.co/2023/07/24/how-to-fix-problems-with-icloud-and-icloud-drive/), reported)
- Collect iCloud Drive logs and state for support with the command: brctl diagnose. **Risk:** Repairs nothing. Output includes folder listings; review it before sharing. ([eclecticlight.co](https://eclecticlight.co/2018/04/12/diagnosing-icloud-problems-using-brctl-sync-budgets-and-throttles/), reported)
- As a last resort, turn iCloud off and on again on the Mac that does not sync. **Risk:** The source warns of side effects and possible data loss, especially with Desktop & Documents Folders or Apple Pay. Back up first. ([eclecticlight.co](https://eclecticlight.co/2023/07/24/how-to-fix-problems-with-icloud-and-icloud-drive/), reported)

## Is bird a virus?

The genuine bird is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.bird"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/iCloudDriveCore.framework/Versions/A/Support/bird`.

## Can I disable bird?

- iCloud Drive files would probably stop syncing on this Mac. (inferred)
- Desktop and Documents folders in iCloud would probably stop syncing with other devices. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Drive (or iCloud Drive). Turn off iCloud Drive or only Desktop & Documents Folders. macOS can keep a local copy in iCloud Drive (Archive).

## What does bird do?

Apple's manual calls bird one of the daemons behind Documents in the Cloud, with no configuration options, and says users should not run it by hand. It runs as an agent for each logged-in user; log studies by The Eclectic Light Company show cloudd, the CloudKit service, handling transfer requests while bird writes downloaded items to disk and records changes.

**Starts.** On demand.

**Connected with.** iCloud Drive, Desktop & Documents Folders in iCloud, Documents that apps store in iCloud.

**History.** Its manual page is dated April 22, 2014. The Eclectic Light Company says iCloud Drive has used Apple's File Provider since macOS Sonoma.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.63 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27. In 13, 14 at `/System/Library/PrivateFrameworks/CloudDocsDaemon.framework/Versions/A/Support/bird`
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, `kTCCServiceLiverpool`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`.
- **Entitlements:** 86, among them private user data (7), protected system storage (5), kernel and hardware (1), Network and iCloud (21). They show what it may do, not what it does.
- **Mach services:** `com.apple.bird`, `com.apple.bird.cache-delete`, `com.apple.bird.push`, `com.apple.bird.token`.
- **Network:** Its entitlements cover CloudKit and Apple push notifications. Apple lists \*.icloud.com, \*.icloud-content.com and \*.apple-cloudkit.com on port 443 for iCloud. Telemetry may show the file transfers under cloudd instead.

<details><summary>All 86 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.private.tcc.manager.compute-designated-requirement`
- `com.apple.private.tcc.override-prompt-policy`

**Protected system storage**

- `com.apple.private.security.storage.CloudDocsDB`
- `com.apple.private.security.storage.CloudKit`
- `com.apple.private.security.storage.DocumentRevisions`
- `com.apple.private.security.storage.MobileDocuments`
- `com.apple.private.security.storage.iCloudDrive`

**Kernel and hardware**

- `com.apple.private.kernel.global-proc-info`

**Network and iCloud**

- `aps-connection-initiate`
- `aps-environment`
- `com.apple.developer.aps-environment`
- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-extended-share-access`
- `com.apple.developer.icloud-services`
- `com.apple.private.appleaccount.app-hidden-from-icloud-settings`
- `com.apple.private.aps-connection-initiate`
- `com.apple.private.cloudkit.accountDetailAccess`
- `com.apple.private.cloudkit.assetBoundaryKey`
- `com.apple.private.cloudkit.customAccounts`
- `com.apple.private.cloudkit.displaysSystemAcceptPrompt`
- `com.apple.private.cloudkit.masquerade`
- `com.apple.private.cloudkit.packages`
- `com.apple.private.cloudkit.participant-pii`
- `com.apple.private.cloudkit.protectiondata`
- `com.apple.private.cloudkit.publishAssets`
- `com.apple.private.cloudkit.spi`
- `com.apple.private.cloudkit.usePublicAPSToken`
- `com.apple.private.desktopservices.icloud-desktop.move-and-merge`
- `com.apple.security.network.client`

**Other**

- `allow-softwareupdated`
- `application-identifier`
- `com.apple.DiagnosticExtensions.extensionHost`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.and.client`
- `com.apple.application-identifier`
- `com.apple.authkit.client.private`
- `com.apple.developer.default-data-protection`
- `com.apple.developer.device-information.user-assigned-device-name`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.fileprovider.enumerate`
- `com.apple.fileprovider.migration-import-progress`
- `com.apple.frontboard.launchapplications`
- `com.apple.frontboard.shutdown`
- `com.apple.internal.fileprovider.fpck`
- `com.apple.internal.fileprovider.sync-root-management`
- `com.apple.mobile.keybagd.UserManager.sync`
- `com.apple.multitasking.termination`
- `com.apple.private.CacheDelete`
- `com.apple.private.clouddocs.bundle-service`
- `com.apple.private.clouddocs.telemetry-disk-checker`
- `com.apple.private.container.access`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.desktopservices.home-folder.set-path`
- `com.apple.private.foundation.fileprovider-any-path`
- `com.apple.private.foundation.fileprovideridentifier`
- `com.apple.private.genstore.icd-fpfs-migration`
- `com.apple.private.iaaccounts`
- `com.apple.private.launchservices.allowopenwithanyhandler`
- `com.apple.private.librarian.can-reclaim-space`
- `com.apple.private.mobileinstall.allowedSPI`
- `com.apple.private.rtcreportingd`
- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.scoped-bookmark-key`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.vfs.authorized-access`
- `com.apple.private.vfs.dataless-manipulation`
- `com.apple.private.vfs.open-by-id`
- `com.apple.private.vfs.snapshot`
- `com.apple.private.vfs.snapshot.user`
- `com.apple.proactive.eventtracker`
- `com.apple.security.application-groups`
- `com.apple.security.enterprise-volume-access`
- `com.apple.springboard.opensensitiveurl`
- `com.apple.springboard.shortcutitems.fullaccess`
- `com.apple.symptom_diagnostics.report`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/Application Support/CloudDocs`: iCloud Drive's support data, listed in the brctl diagnose report. ([source](https://eclecticlight.co/2018/04/12/diagnosing-icloud-problems-using-brctl-sync-budgets-and-throttles/))
- `~/Library/Mobile Documents`: Synced iCloud folders, listed in the brctl diagnose report. ([source](https://eclecticlight.co/2018/04/12/diagnosing-icloud-problems-using-brctl-sync-budgets-and-throttles/))
- `~/Library/Mobile Documents/com~apple~CloudDocs`: The main iCloud Drive folder in Finder. ([source](https://eclecticlight.co/2023/07/17/how-does-icloud-work-plus-a-new-version-of-cirrus/))

## Management profile keys

- `allowCloudDocumentSync`: In com.apple.applicationaccess. False disables document and key-value syncing to iCloud. macOS 10.11 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowCloudDesktopAndDocuments`: In com.apple.applicationaccess. False disables iCloud Desktop and Documents services. macOS 10.12.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.bird` (agent): `/System/Library/LaunchAgents/com.apple.bird.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [iCloud Drive, File Provider and FPCK](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/) (The Eclectic Light Company, 2026-12-04): Tests File Provider check and repair commands on iCloud Drive and shows their limits.
2. [How to fix problems with iCloud and iCloud Drive](https://eclecticlight.co/2023/07/24/how-to-fix-problems-with-icloud-and-icloud-drive/) (The Eclectic Light Company, 2023-07-24): Fixes for stuck iCloud Drive sync, from moving files to turning iCloud off, with risks.
3. [Diagnosing iCloud problems using brctl, sync budgets and throttles](https://eclecticlight.co/2018/04/12/diagnosing-icloud-problems-using-brctl-sync-budgets-and-throttles/) (The Eclectic Light Company, 2018-04-12): Shows a brctl diagnose report, including sync budgets that may slow uploads.
4. [Inside iCloud Drive: Downloading](https://eclecticlight.co/2018/04/04/inside-icloud-drive-downloading/) (The Eclectic Light Company, 2018-04-04): Follows one iCloud Drive download through the log, showing what bird and cloudd each do.
5. [How does iCloud work? Plus a new version of Cirrus](https://eclecticlight.co/2023/07/17/how-does-icloud-work-plus-a-new-version-of-cirrus/) (The Eclectic Light Company, 2023-07-17): Explains how iCloud Drive and CloudKit differ, including their log entries.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about bird](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=bird%3A%20&process=bird) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22bird%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
