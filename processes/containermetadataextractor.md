---
name: "ContainerMetadataExtractor"
summary: "Probably reads the iCloud Drive details an app declares for its iCloud container and passes them to iCloud Drive's background service."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/iCloudDriveService.framework/XPCServices/ContainerMetadataExtractor.xpc/Contents/MacOS/ContainerMetadataExtractor"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# ContainerMetadataExtractor

Probably reads the iCloud Drive details an app declares for its iCloud container and passes them to iCloud Drive's background service.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/containermetadataextractor)

## Why it gets busy

- Probably when an app that uses iCloud Drive is first opened or a newer build is detected; Apple describes this timing for iOS, without naming this process. ([developer.apple.com](https://developer.apple.com/library/archive/qa/qa1893/_index.html), inferred)

## Is ContainerMetadataExtractor a virus?

The genuine ContainerMetadataExtractor is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.CloudDocsDaemon.container-metadata-extractor"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/iCloudDriveService.framework/XPCServices/ContainerMetadataExtractor.xpc/Contents/MacOS/ContainerMetadataExtractor`.

## Can I disable ContainerMetadataExtractor?

- Probably, an app's new or changed container details would not reach iCloud Drive, so its folder there could be missing or outdated. (inferred)

## What does ContainerMetadataExtractor do?

Its signing identifier ties this XPC service to CloudDocsDaemon, and Apple says iCloud Drive extracts the NSUbiquitousContainers entry from an app's Info.plist and associates it with the app's iCloud containers, without naming the process. Its entitlements also let it look up app containers and read, change and delete privacy (TCC) records, for an undocumented reason.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** iCloud Drive, App folders in iCloud Drive.

**History.** A service with the same name was in the CloudDocsDaemon private framework in iOS 8.3; in macOS 27.3 it is in the iCloudDriveService private framework.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 10, among them private user data (4). They show what it may do, not what it does.

<details><summary>All 10 entitlements</summary>

**Private user data**

- `com.apple.private.tcc.manager.access.delete`
- `com.apple.private.tcc.manager.access.modify`
- `com.apple.private.tcc.manager.access.read`
- `com.apple.private.tcc.manager.check-by-audit-token`

**Other**

- `com.apple.private.MobileContainerManager.lookup`
- `com.apple.private.coreservices.canmaplsdatabase`
- `com.apple.private.security.restricted-application-groups`
- `com.apple.security.application-groups`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [BRContainerMetadataExtractorProtocol.h](https://github.com/ichitaso/iOS-iphoneheaders/blob/master/iOS8.3/System/Library/PrivateFrameworks/CloudDocsDaemon.framework/XPCServices/ContainerMetadataExtractor.xpc/BRContainerMetadataExtractorProtocol.h) (GitHub): Shows the exact request the iOS 8.3 version of the service accepts, dumped from Apple's binary.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about ContainerMetadataExtractor](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ContainerMetadataExtractor%3A%20&process=ContainerMetadataExtractor) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ContainerMetadataExtractor%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
