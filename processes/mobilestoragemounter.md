---
name: "MobileStorageMounter"
summary: "Probably mounts disk images signed by Apple, such as developer disk images and cryptexes, and loads their trust caches."
summary_basis: inferred
path: "/usr/libexec/MobileStorageMounter"
kind: daemon
launchd_labels: ["com.apple.mobile.storage_mounter"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# MobileStorageMounter

Probably mounts disk images signed by Apple, such as developer disk images and cryptexes, and loads their trust caches.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mobilestoragemounter)

## Is MobileStorageMounter a virus?

The genuine MobileStorageMounter is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.MobileStorageMounter"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/MobileStorageMounter`.

## Can I disable MobileStorageMounter?

- Probably the mounting of developer disk images and other signed images, and the start of background jobs inside them. (inferred)

## What does MobileStorageMounter do?

This launchd daemon runs as root, takes requests over the Mach service com.apple.mobile.storage\_mounter.xpc, and has entitlements to attach disk images, load trust caches, install cryptexes and submit launchd jobs. Apple does not describe it in a man page.

**Starts.** On demand.

**History.** Apple's security notes name MobileStorageMounter for macOS Ventura 13.4, in an entry added on July 16, 2024, and again for macOS Tahoe 26.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 24, among them protected system storage (2), security controls (1), credentials and keys (1), kernel and hardware (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.storage_mounter.xpc`.

<details><summary>All 24 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileStorageMounter`
- `com.apple.rootless.storage.MobileStorageMounter`

**Security controls**

- `com.apple.private.amfi.can-load-trust-cache`

**Credentials and keys**

- `com.apple.keystore.device`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`
- `com.apple.security.ts.nvram-read`

**Other**

- `com.apple.diskimages.attach`
- `com.apple.private.InstallCoordination.allowed`
- `com.apple.private.InstallCoordination.diskImageContentRegistration`
- `com.apple.private.img4.nonce.cryptex`
- `com.apple.private.img4.nonce.ddi`
- `com.apple.private.img4.nonce.pdi`
- `com.apple.private.pmap.load-trust-cache`
- `com.apple.private.security.AppleImage4.user-client`
- `com.apple.private.security.cryptex.install`
- `com.apple.private.security.disk-device-access`
- `com.apple.private.xpc.launchd.allow-submit-launch-angels`
- `com.apple.private.xpc.launchd.job-manager`
- `com.apple.private.xpc.launchd.storage-mounter`
- `com.apple.security.exception.files.absolute-path.read-write`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-groups`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.mobile.storage_mounter` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.storage_mounter.plist`

## Security history

- [CVE-2025-43355](https://support.apple.com/en-us/125110), fixed in macOS Tahoe 26: An app may be able to cause a denial-of-service. Apple fixed a type confusion issue.
- [CVE-2023-42958](https://support.apple.com/en-us/106333), fixed in macOS Ventura 13.4: An app may be able to gain elevated privileges. Apple fixed a permissions issue with additional restrictions.

## Discussion elsewhere

1. [SUMMARY: macOS Ventura Beta 22A5266r](https://github.com/xsscx/srd/issues/38) (GitHub (xsscx/srd), 2022-06-10): Shows its log messages during a cryptex mount on Apple security research iPhones, and a related sandbox denial.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about MobileStorageMounter](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=MobileStorageMounter%3A%20&process=MobileStorageMounter) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22MobileStorageMounter%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
