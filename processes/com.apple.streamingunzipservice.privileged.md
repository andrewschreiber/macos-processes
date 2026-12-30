---
name: "com.apple.StreamingUnzipService.privileged"
summary: "Unpacks macOS update downloads as they arrive, writing them into a protected folder that ordinary apps cannot change."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/StreamingZip.framework/Versions/A/XPCServices/com.apple.StreamingUnzipService.privileged.xpc/Contents/MacOS/com.apple.StreamingUnzipService.privileged"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.StreamingUnzipService.privileged

Unpacks macOS update downloads as they arrive, writing them into a protected folder that ordinary apps cannot change.

macOS 13 to 27 · Macs and VMs · XPC service, runs as \_nsurlsessiond

[Web page with charts](https://usesour.com/docs/macos/com.apple.streamingunzipservice.privileged)

## Why it gets busy

- A macOS update is downloading. Eclectic Light saw significant CPU use by the related com.apple.StreamingUnzipService during a Ventura update download; this variant probably behaves the same way. ([eclecticlight.co](https://eclecticlight.co/2022/11/14/how-does-ventura-update-faster-inside-the-macos-update-process/), inferred)

## Is com.apple.StreamingUnzipService.privileged a virus?

The genuine com.apple.StreamingUnzipService.privileged is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.StreamingUnzipService.privileged"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/StreamingZip.framework/Versions/A/XPCServices/com.apple.StreamingUnzipService.privileged.xpc/Contents/MacOS/com.apple.StreamingUnzipService.privileged`.

## Can I disable com.apple.StreamingUnzipService.privileged?

- macOS updates would probably fail to unpack and prepare. ([jhftss.github.io](https://jhftss.github.io/The-Nightmare-of-Apple-OTA-Update/), inferred)

## What does com.apple.StreamingUnzipService.privileged do?

This XPC service in Apple's private StreamingZip framework writes there through its com.apple.rootless.storage.MobileAssetDownload entitlement. Security researcher Mickey Jin reports that nsurlsessiond downloads the components while this service decompresses them, and describes it as part of Apple's fix for an update downgrade attack.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** Software Update.

**History.** An October 2023 article by Mickey Jin calls it newly introduced, added when Apple reworked update downloads to fix CVE-2023-35983, which Apple lists as fixed in macOS Ventura 13.5.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 9.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 2.86 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 5, among them protected system storage (2), security controls (1). They show what it may do, not what it does.

<details><summary>All 5 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.storage.MobileAssetDownload`
- `com.apple.rootless.volume.Update`

**Security controls**

- `com.apple.private.quarantine.control`

**Other**

- `com.apple.private.sandbox.profile:embedded`
- `com.apple.private.vfs.entitled-reserve-access`

</details>

## Security history

- [CVE-2023-35983](https://support.apple.com/en-us/HT213843), fixed in macOS Ventura 13.5: An app may be able to modify protected parts of the file system. A researcher reports that this service was introduced as part of the fix. Apple names the component Assets, not this process.
- [CVE-2019-8568](https://support.apple.com/HT210119), fixed in macOS Mojave 10.14.5: A local user may be able to modify protected parts of the file system. The entry names the framework, not this service. Apple names the component StreamingZip, not this process.

## Discussion elsewhere

1. [The Nightmare of Apple's OTA Update: Bypassing the Signature Verification and Pwning the Kernel](https://jhftss.github.io/The-Nightmare-of-Apple-OTA-Update/) (jhftss.github.io, 2023-10-15): Explains why Apple added the service and how it fits into updates.
2. [How does Ventura update faster? Inside the macOS update process](https://eclecticlight.co/2022/11/14/how-does-ventura-update-faster-inside-the-macos-update-process/) (eclecticlight.co, 2022-11-14): Follows a Ventura update through the log, showing when the non-privileged unzip service is busy.

## What is missing

How to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.StreamingUnzipService.privileged](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.StreamingUnzipService.privileged%3A%20&process=com.apple.StreamingUnzipService.privileged) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.StreamingUnzipService.privileged%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
