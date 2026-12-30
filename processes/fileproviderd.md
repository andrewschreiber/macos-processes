---
name: "fileproviderd"
summary: "Coordinates file listing and property lookup between macOS and the file provider extensions of iCloud Drive and other cloud storage apps."
summary_basis: documented
path: "/System/Library/PrivateFrameworks/FileProvider.framework/Support/fileproviderd"
kind: agent
launchd_labels: ["com.apple.FileProvider"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fileproviderd

Coordinates file listing and property lookup between macOS and the file provider extensions of iCloud Drive and other cloud storage apps.

macOS 13 to 27 · Macs and VMs · agent, runs as the logged-in user

[Web page with charts](https://usesour.com/docs/macos/fileproviderd)

## Why is fileproviderd using so much CPU?

- Active syncing by a cloud service such as iCloud, Dropbox, OneDrive or Google Drive. ([osxdaily.com](https://osxdaily.com/2024/03/16/what-is-fileproviderd-on-mac-why-doe), reported)
- On macOS 26.1, browsing folders in Open and Save panels with items at the top level of iCloud Drive. Apple confirmed the panel lag as a known issue. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- An iCloud Drive sync that never finishes. One user on macOS 26.5.2 saw constant CPU use with "Possible slow statement" and "scheduler not stable" log messages. ([developer.apple.com](https://developer.apple.com/forums/thread/837682), reported)
- Opening OneDrive, in one 2023 user report with no confirmed cause. ([techcommunity.microsoft.com](https://techcommunity.microsoft.com/discussions/onedriveforbusiness/onedrive-for-mac-causes-the-mac-to-hang/3848943), reported)

**Normal or not?** OSXDaily ties high CPU use to active cloud syncing and advises letting it finish; it treats only use that continues afterward as a problem.

## What you can do

- If Open and Save panels lag on macOS 26.1, update to macOS 26.2 or later. An Apple engineer said the bug should be fixed as of 26.2 beta 2, and the reporter confirmed it. **Risk:** This covers the panel lag only. It may not help with other causes of high CPU use. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- If you must stay on macOS 26.1, try moving loose files and folders from the top level of iCloud Drive into its Documents or Downloads folder. **Risk:** May not last: the reporter's lag later returned on one Mac. Changed paths may break apps, aliases and shortcuts, and the move syncs to your other devices. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), reported)
- To list files that fail the File Provider consistency check, run fileproviderctl check -v -o followed by an output file path. **Risk:** Results are hard to interpret. In one test every run ended with an error, and the separate repair command fixed only some reported items. Back up before any repair. ([eclecticlight.co](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/), reported)

## Is fileproviderd a virus?

The genuine fileproviderd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.fileproviderd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/FileProvider.framework/Support/fileproviderd`.

## Can I disable fileproviderd?

- iCloud Drive syncing and downloads would probably stop on macOS Sonoma and later. ([eclecticlight.co](https://eclecticlight.co/2026/05/09/explainer-file-provider-and-cloud-services/), inferred)
- Third-party cloud folders built on File Provider would probably stop listing, uploading and downloading files. ([developer.apple.com](https://developer.apple.com/documentation/fileprovider/synchronizing-files-using-file-provider-extensions.md), inferred)
- Files stored only in the cloud would probably fail to open, because macOS must ask the provider extension for their content. ([developer.apple.com](https://developer.apple.com/documentation/fileprovider/synchronizing-files-using-file-provider-extensions.md), inferred)

**Supported way to turn it off.** No single switch turns it off. For iCloud Drive: System Settings \> your name \> iCloud \> Drive; Apple says you can keep a local copy in an iCloud Drive (Archive) folder. Other cloud apps have their own controls.

## What does fileproviderd do?

Apple's man page says this per-user launchd agent controls the interaction between extensions and filecoordinationd, the file coordination daemon. It also says the process has no configuration options and that users should not run it manually.

**Starts.** On demand.

**Connected with.** iCloud Drive, Desktop & Documents Folders in iCloud, Third-party cloud storage in the Finder, such as OneDrive, Open and Save panels that show cloud folders, Optimize Mac Storage.

**History.** The man page is dated November 2017. The Eclectic Light Company says Apple began encouraging cloud services to use File Provider in 2021, and iCloud Drive fully adopted it in macOS Sonoma in 2023.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.8 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.29 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, photos, `kTCCServiceSystemPolicyAppBundles`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`, `kTCCServiceSystemPolicyRemovableVolumes`.
- **Entitlements:** 68, among them private user data (4), protected system storage (4), security controls (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** 7, for example `com.apple.FileProvider`, `com.apple.FileProvider.cache-delete`, `com.apple.FileProvider.sim2host`.
- **Network:** Its launchd job registers push services for file providers. Apple says a provider's server can send a push notification that makes macOS check for changes. The provider's extension contacts its own server to list and transfer files.

<details><summary>All 68 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`
- `com.apple.private.tcc.manager.compute-designated-requirement`
- `com.apple.private.tcc.override-prompt-policy`

**Protected system storage**

- `com.apple.private.security.storage.DocumentRevisions`
- `com.apple.private.security.storage.FileProvider`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.iCloudDrive`

**Security controls**

- `com.apple.private.endpoint-security.dataless-manipulation`

**Credentials and keys**

- `com.apple.private.LocalAuthentication.CallerName`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.private.kernel.global-proc-info`

**Network and iCloud**

- `com.apple.developer.icloud-services`
- `com.apple.private.aps-connection-initiate`

**Other**

- `com.apple.TapToRadarKit.service-access`
- `com.apple.apfs.spec_telemetry`
- `com.apple.application-identifier`
- `com.apple.duet.activityscheduler.allow`
- `com.apple.fileprovider.enumerate`
- `com.apple.fileprovider.extension-host`
- `com.apple.fileprovider.fpck-service`
- `com.apple.fileprovider.import-cookie`
- `com.apple.fileprovider.resolver`
- `com.apple.mobile.keybagd.UserManager.sync`
- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.private.ArchiveService.XPC`
- `com.apple.private.CacheDelete`
- `com.apple.private.CoreAuthentication.SPI`
- `com.apple.private.MobileContainerManager.otherIdLookup`
- `com.apple.private.MobileContainerManager.unrestrictedPersona`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.apfs.share-range`
- `com.apple.private.canGetAppLinkInfo`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.corespotlight.internal`
- `com.apple.private.corespotlight.search.internal`
- `com.apple.private.desktopservices.cloud-detach-folders`
- `com.apple.private.desktopservices.cloud-repair-perm`
- `com.apple.private.desktopservices.home-folder.set-path`
- `com.apple.private.foundation.fileprovider-any-path`
- `com.apple.private.managedclient.configurationprofiles`
- `com.apple.private.personas.propagate`
- `com.apple.private.pluginkit.manager`
- `com.apple.private.rtcreportingd`
- `com.apple.private.security.daemon-container`
- `com.apple.private.security.register-sync-root`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.security.scoped-bookmark-key`
- `com.apple.private.usernotifications.bundle-identifiers`
- `com.apple.private.vfs.authorized-access`
- `com.apple.private.vfs.dataless-manipulation`
- `com.apple.private.vfs.dirlseek`
- `com.apple.private.vfs.move-data-extents`
- `com.apple.private.vfs.open-by-id`
- `com.apple.private.vfs.skip-mtime-updates`
- `com.apple.private.vfs.support-long-paths`
- `com.apple.proactive.eventtracker`
- `com.apple.runningboard.assertions.fileprovider`
- `com.apple.runningboard.terminateprocess`
- `com.apple.security.application-groups`
- `com.apple.security.enterprise-volume-access`
- `com.apple.security.files.bookmarks.app-scope`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.spaceattribution.private`
- `com.apple.symptom_diagnostics`
- `com.apple.symptom_diagnostics.report`
- `com.apple.trial.client`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/Application Support/FileProvider/`: Holds UUID-named folders that File Provider uses to manage transfers. The article's author believes files are staged here on the way to and from iCloud Drive. ([source](https://eclecticlight.co/2024/03/07/icloud-drive-in-sonoma-clones-sparse-files-versions-and-more/))
- `~/Library/CloudStorage/`: A third-party provider's folder, as shown in a developer's error message. ([source](https://developer.apple.com/forums/thread/765374))

## Management profile keys

- `ManagementAllowsRemoteSyncing (payload com.apple.fileproviderd)`: Default true. False disables File Provider sync for all apps. macOS 26.4 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.fileproviderd.yaml))
- `ManagementAllowsKnownFolderSyncing (payload com.apple.fileproviderd)`: Default true. False stops all apps from syncing the Desktop and Documents folders, but not other files. macOS 15.2 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.fileproviderd.yaml))
- `AllowManagedFileProvidersToRequestAttribution (payload com.apple.fileproviderd)`: Default false. True lets file providers see the path of the process that requests a file. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.fileproviderd.yaml))

## launchd jobs

- `com.apple.FileProvider` (agent), session: Aqua: `/System/Library/LaunchAgents/com.apple.FileProvider.plist`

## Security history

- [CVE-2026-43659](https://support.apple.com/en-us/127115), fixed in macOS Tahoe 26.5: An app may be able to access sensitive user data. Apple names the component FileProvider, not this process.
- [CVE-2024-54469](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: A local user may be able to leak sensitive user information. Apple names the component FileProvider, not this process.
- [CVE-2024-44131](https://support.apple.com/en-us/121238), fixed in macOS Sequoia 15: An app may be able to access sensitive user data. Apple names the component FileProvider, not this process.

## Discussion elsewhere

1. [macOS 26.1 – Severe lag in Open/Save panels when iCloud Drive root contains any items (FileProvider v3 regression)](https://developer.apple.com/forums/thread/806709) (Apple Developer Forums, 2025-11): Apple engineer confirms the bug, explains the repeated work behind it, and names the beta that fixes it.
2. [iCloud Drive, File Provider and FPCK](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/) (The Eclectic Light Company, 2026-12-04): Tests fileproviderctl check and repair on a real iCloud Drive and shows their limits.
3. [Xcode hangs on Loading and iCloud Drive Desktop never finishes syncing (Possible slow statement / FileProvider)](https://developer.apple.com/forums/thread/837682) (Apple Developer Forums, 2026-07): Logs from a never-ending sync on macOS 26.5.2; no replies when checked.

## What is missing

Result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about fileproviderd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fileproviderd%3A%20&process=fileproviderd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fileproviderd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
