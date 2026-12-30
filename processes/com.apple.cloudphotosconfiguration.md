---
name: "com.apple.CloudPhotosConfiguration"
summary: "Probably a helper that reports and changes iCloud Photos setup, such as its status and which library is the system photo library."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CloudPhotoServices.framework/Versions/A/XPCServices/com.apple.CloudPhotosConfiguration.xpc/Contents/MacOS/com.apple.CloudPhotosConfiguration"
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

# com.apple.CloudPhotosConfiguration

Probably a helper that reports and changes iCloud Photos setup, such as its status and which library is the system photo library.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | iCloud Photos, Photos app, iCloud settings in System Settings |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.CloudPhotosConfiguration](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CloudPhotosConfiguration%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CloudPhotosConfiguration%3A%20&process=com.apple.CloudPhotosConfiguration) |

## What it does

It is a sandboxed XPC service in Apple's private CloudPhotoServices framework, with entitlements for iCloud account access and photo library management; no launchd job for it was found. Apple has no man page for it, so its full role is not confirmed.

**History.** It dates back to at least the macOS Sierra public beta (build 16A312a), where a MacRumors user reported it crashing.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.CloudPhotosConfiguration"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CloudPhotoServices.framework/Versions/A/XPCServices/com.apple.CloudPhotosConfiguration.xpc/Contents/MacOS/com.apple.CloudPhotosConfiguration`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Apps and settings that ask it for iCloud Photos status or the system photo library would probably get no answer. (inferred)

**Supported way to turn it off.** System Settings \> your name \> iCloud \> Photos \> Sync this Mac turns off iCloud Photos on this Mac. No source says that the process then stops running.

## What it can reach

- **Privacy:** Apple lets it use without asking you: photos.
- **Entitlements:** 12, among them private user data (4), security controls (1), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.photos.service.internal.cloud`, `com.apple.private.photos.service.internal.library`, `com.apple.private.photos.service.librarymanagement`, `com.apple.private.tcc.allow`

**Security controls:** `com.apple.private.amfi.version-restriction`

**Network and iCloud:** `com.apple.private.icloud-account-access`

**Other:** `com.apple.accounts.appleaccount.fullaccess`, `com.apple.private.accounts.allaccounts`, `com.apple.private.xpc.launchd.loginitem-outside-bundle`, `com.apple.security.app-sandbox`, `com.apple.security.temporary-exception.mach-lookup.global-name`, `com.apple.security.temporary-exception.shared-preference.read-write`

</details>

## Management profile keys

- `allowCloudPhotoLibrary`: In the com.apple.applicationaccess payload, false disables iCloud Photos and removes photos not fully downloaded from local storage. macOS 10.12 or later. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [cloudphotosconfiguration quit unexpectedly](https://forums.macrumors.com/threads/cloudphotosconfiguration-quit-unexpectedly.1991325/) (MacRumors Forums): Crash report from a macOS Sierra beta that shows which functions the process was running.

## Not known yet

- Result of removing it
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss com.apple.CloudPhotosConfiguration

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.CloudPhotosConfiguration](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.CloudPhotosConfiguration%3A%20&process=com.apple.CloudPhotosConfiguration) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.CloudPhotosConfiguration%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.cloudphotosconfiguration.md)
