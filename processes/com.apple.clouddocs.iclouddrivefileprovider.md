---
name: "com.apple.CloudDocs.iCloudDriveFileProvider"
summary: "Apple's File Provider extension for iCloud Drive, connecting it to the macOS system that shows, downloads and uploads cloud files in Finder."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CloudDocs.framework/PlugIns/com.apple.CloudDocs.iCloudDriveFileProvider.appex/Contents/MacOS/com.apple.CloudDocs.iCloudDriveFileProvider"
kind: app extension
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.CloudDocs.iCloudDriveFileProvider

Apple's File Provider extension for iCloud Drive, connecting it to the macOS system that shows, downloads and uploads cloud files in Finder.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · app extension

[Web page with charts](https://usesour.com/docs/macos/com.apple.clouddocs.iclouddrivefileprovider)

## Why it gets busy

- Probably many iCloud Drive files being uploaded, downloaded or changed on another device. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2021/10182), inferred)

## What you can do

- If Open and Save dialogs lag on macOS 26.1 when the top level of iCloud Drive holds items, update to macOS 26.2 or later. An Apple engineer said the bug should be fixed as of 26.2 beta 2. **Risk:** System update; addresses only that dialog bug, not iCloud sync problems in general. ([developer.apple.com](https://developer.apple.com/forums/thread/806709), documented)
- For constant fileproviderd load, one user turned iCloud Drive off, kept a copy of the files, rebooted and turned it on again, then also had to sign out of his Apple Account and back in. **Risk:** Changes not yet uploaded may be at risk, so back up first. Files must sync again, and signing out affects other iCloud features. ([flohgro.com](https://flohgro.com/blog/fixing-fileproviderd-on-macos-tahoe/), reported)
- To find sync inconsistencies, run: fileproviderctl check -v -o \[outputFilePath\] **Risk:** Hard to interpret: in one December 2026 test, some reported errors did not match what iCloud Drive showed, and the matching repair command left most in place. ([eclecticlight.co](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/), reported)

## Is com.apple.CloudDocs.iCloudDriveFileProvider a virus?

The genuine com.apple.CloudDocs.iCloudDriveFileProvider is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CloudDocs.iCloudDriveFileProvider"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudDocs.framework/PlugIns/com.apple.CloudDocs.iCloudDriveFileProvider.appex/Contents/MacOS/com.apple.CloudDocs.iCloudDriveFileProvider`.

## Can I disable com.apple.CloudDocs.iCloudDriveFileProvider?

- Probably iCloud Drive files stop syncing on this Mac. (inferred)
- Probably Desktop and Documents stop syncing, if stored in iCloud Drive. (inferred)

**Supported way to turn it off.** System Settings \> \[your name\] \> iCloud \> Drive (or iCloud Drive) \> Sync this Mac

## What does com.apple.CloudDocs.iCloudDriveFileProvider do?

The Photos library has a separate file provider. This extension ships inside the private CloudDocs framework without its own launchd job, and its exact split of work with fileproviderd, bird and cloudd is not confirmed.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** iCloud Drive, Desktop & Documents Folders in iCloud, Finder, Open and Save dialogs.

**History.** iCloud Drive switched to File Provider in macOS Sonoma (14), according to The Eclectic Light Company; no source found says when this extension first shipped.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceFileProviderDomain`, `kTCCServiceLiverpool`, `kTCCServiceSystemPolicyDesktopFolder`, `kTCCServiceSystemPolicyDocumentsFolder`.
- **Entitlements:** 24, among them private user data (2), Network and iCloud (4). They show what it may do, not what it does.
- **Network:** Probably Apple's iCloud servers. It links CloudKit and ApplePushService and has iCloud entitlements, but no source confirms which connections it makes itself and which go through cloudd.

<details><summary>All 24 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.allow`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Network and iCloud**

- `com.apple.developer.icloud-container-environment`
- `com.apple.developer.icloud-container-identifiers`
- `com.apple.developer.icloud-services`
- `com.apple.private.cloudkit.masquerade`

**Other**

- `application-identifier`
- `com.apple.accounts.appleaccount.fullaccess`
- `com.apple.application-identifier`
- `com.apple.clouddocs.internal.fpfs-extension`
- `com.apple.fileprovider.purposeidentifier`
- `com.apple.private.clouddocs.folder-sharing-proxy`
- `com.apple.private.clouddocs.sync-bubble-client`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.librarian.container-proxy`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.private.vfs.open-by-id`
- `com.apple.security.app-sandbox`
- `com.apple.security.application-groups`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.files.user-selected.executable`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.sbpl`
- `com.apple.usermanagerd.persona.fetch`

</details>

## Files

- `~/Library/Mobile Documents/com~apple~CloudDocs`: The user's real iCloud Drive documents, not a cache. ([source](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/))
- `~/Library/Application Support/FileProvider`: Holds UUID-named folders for File Provider data; a user's trace linked one to iCloud Drive. ([source](https://developer.apple.com/forums/thread/806709))

## Management profile keys

- `allowCloudDocumentSync`: In com.apple.applicationaccess. False disables document and key-value syncing to iCloud. macOS 10.11 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowCloudDesktopAndDocuments`: In com.apple.applicationaccess. False disables iCloud Desktop and Documents services. macOS 10.12.4 and later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [macOS 26.1 – Severe lag in Open/Save panels when iCloud Drive root contains any items (FileProvider v3 regression)](https://developer.apple.com/forums/thread/806709) (Apple Developer Forums, 2025-11): An Apple engineer explains the dialog lag and names the build that fixes it.
2. [iCloud Drive, File Provider and FPCK](https://eclecticlight.co/2026/12/04/icloud-drive-file-provider-and-fpck/) (The Eclectic Light Company, 2026-12-04): Names this provider and tests Apple's check and repair commands on a real iCloud Drive.
3. [Fixing fileproviderd on macOS Tahoe](https://flohgro.com/blog/fixing-fileproviderd-on-macos-tahoe/) (FlohGro, 2026-02-11): One user's long hunt for constant fileproviderd load, including failed steps.
4. [Xcode hangs on Loading and iCloud Drive Desktop never finishes syncing (Possible slow statement / FileProvider)](https://developer.apple.com/forums/thread/837682) (Apple Developer Forums, 2026-07): Log messages from a stuck iCloud Drive Desktop sync on macOS 26.5.2; no replies when checked.
5. [iCloud Drive in Sonoma: Mechanisms, throttling and system limits](https://eclecticlight.co/2024/03/05/icloud-drive-in-sonoma-mechanisms-throttling-and-system-limits/) (The Eclectic Light Company, 2024-03-05): Logs show how bird and fileproviderd act during sync, and how brief throttling looks.

## What is missing

How to tell normal work from a problem, result of removing it.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.CloudDocs.iCloudDriveFileProvider](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CloudDocs.iCloudDriveFileProvider%3A%20&process=com.apple.CloudDocs.iCloudDriveFileProvider) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CloudDocs.iCloudDriveFileProvider%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
