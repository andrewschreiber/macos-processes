---
name: "com.apple.photos.ImageConversionService"
summary: "Probably converts images between formats in the background for Photos, for example HEIC pictures to JPEG."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/MediaConversionService.framework/Versions/A/XPCServices/com.apple.photos.ImageConversionService.xpc/Contents/MacOS/com.apple.photos.ImageConversionService"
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

# com.apple.photos.ImageConversionService

Probably converts images between formats in the background for Photos, for example HEIC pictures to JPEG.

macOS 13 to 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/com.apple.photos.imageconversionservice)

## Why is com.apple.photos.ImageConversionService using so much CPU?

- Many photos were recently imported from an iPhone, as one user on macOS Ventura 13.3.1 saw. ([discussions.apple.com](https://web.archive.org/web/20261116204256/https://discussions.apple.com/thread/255655724), reported, not rechecked)
- A photo was edited; one user says a single edit starts it and it can run for hours after Photos quits. ([forums.macrumors.com](https://forums.macrumors.com/threads/problem-with-apple-image-conversion-service.2213197/), reported, not rechecked)
- RAW images are in use; one user reports very high memory use that causes swapping. ([forums.macrumors.com](https://forums.macrumors.com/threads/photos-app-makes-raw-files-blurry-after-editing.2238766), reported, not rechecked)
- macOS was upgraded; one user then saw constant high CPU use, also from photolibraryd and photoanalysisd. ([discussions.apple.com](https://web.archive.org/web/20261118062555/https://discussions.apple.com/thread/251528132), reported, not rechecked)

## What you can do

- Quit Photos. If memory use stays very high, force quit this process in Activity Monitor, as one user does with RAW images. **Risk:** Probably loses the conversion in progress; the work may start again later. ([forums.macrumors.com](https://forums.macrumors.com/threads/photos-app-makes-raw-files-blurry-after-editing.2238766), reported, not rechecked)

## Is com.apple.photos.ImageConversionService a virus?

The genuine com.apple.photos.ImageConversionService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.photos.ImageConversionService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/MediaConversionService.framework/Versions/A/XPCServices/com.apple.photos.ImageConversionService.xpc/Contents/MacOS/com.apple.photos.ImageConversionService`.

## Can I disable com.apple.photos.ImageConversionService?

- Photos probably could not make converted copies, such as JPEG versions of HEIC pictures. (inferred)

## What does com.apple.photos.ImageConversionService do?

This sandboxed XPC service in Apple's private MediaConversionService framework has entitlements covering Photos libraries and links ImageIO, CoreImage and CMPhoto; no launchd job was found. A user on Apple's forum says it makes more compatible previews for the Media Browser.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Photos, Media Browser.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 24, among them private user data (1), protected system storage (5), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 24 entitlements</summary>

**Private user data**

- `com.apple.private.photos.restrictedresources.read`

**Protected system storage**

- `com.apple.private.security.storage.AppDataContainers`
- `com.apple.private.security.storage.MobileAssetGenerativeModels`
- `com.apple.private.security.storage.Photos`
- `com.apple.private.security.storage.PhotosLibraries`
- `com.apple.private.security.storage.os_eligibility.readonly`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.aned.private.ANEAccess.allow`
- `com.apple.coremedia.cameraviewfinder`
- `com.apple.modelcatalog.full-access`
- `com.apple.modelmanager.inference`
- `com.apple.private.assets.accessible-asset-types`
- `com.apple.private.trustd.prl-access`
- `com.apple.security.app-sandbox`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-only`
- `com.apple.security.exception.files.home-relative-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.shared-preference.read-only`
- `com.apple.security.hardened-process`
- `com.apple.security.hardened-process.checked-allocations`
- `com.apple.security.temporary-exception.files.absolute-path.read-only`
- `com.apple.security.temporary-exception.mach-lookup.global-name`
- `com.apple.security.temporary-exception.shared-preference.read-only`

</details>

## Files

- `$TMPDIR/com.apple.photos.ImageConversionService`: Temporary working folder where a user saw files repeatedly appear and vanish a second later. A forum reply advises only looking and deleting nothing. ([source](https://web.archive.org/web/20261116204256/https://discussions.apple.com/thread/255655724))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Is it normal for ImageConversionService to be creating and deleting files by itself?](https://web.archive.org/web/20261116204256/https://discussions.apple.com/thread/255655724) (Apple Community, archived copy): A Ventura 13.3.1 user describes high CPU use and constant temporary folder changes after an iPhone import.
2. [Problem with Apple Image Conversion Service](https://forums.macrumors.com/threads/problem-with-apple-image-conversion-service.2213197/) (MacRumors Forums, 2019): Users compare heavy CPU use on a new MacBook Pro, one with iCloud Photos off.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.photos.ImageConversionService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.photos.ImageConversionService%3A%20&process=com.apple.photos.ImageConversionService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.photos.ImageConversionService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
