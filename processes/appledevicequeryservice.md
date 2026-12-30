---
name: "AppleDeviceQueryService"
summary: "Probably gives other Apple system software hardware details, such as identifiers of parts inside the Mac. Apple does not document it."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleDeviceQuerySupport.framework/Versions/A/XPCServices/AppleDeviceQueryService.xpc/Contents/MacOS/AppleDeviceQueryService"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# AppleDeviceQueryService

Probably gives other Apple system software hardware details, such as identifiers of parts inside the Mac. Apple does not document it.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about AppleDeviceQueryService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleDeviceQueryService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleDeviceQueryService%3A%20&process=AppleDeviceQueryService) |

## What it does

This XPC service sits in Apple's private AppleDeviceQuerySupport framework, and no launchd job was found for it. Its entitlements cover storage, camera, cellular baseband, NFC, the Secure Enclave, the SMC and protected MobileGestalt keys, some of which a given Mac may lack, suggesting it reads many hardware parts, but no source confirms this.

**History.** A third-party listing of macOS 15.3.1 private frameworks includes the parent framework; no source found says when this service first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleDeviceQueryService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleDeviceQuerySupport.framework/Versions/A/XPCServices/AppleDeviceQueryService.xpc/Contents/MacOS/AppleDeviceQueryService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 34, among them security controls (1), credentials and keys (2), kernel and hardware (4). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.fdr-access`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.camera.iokit-user-access`, `com.apple.developer.driverkit.userclient-access`, `com.apple.pearl.iokit-user-access`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.CommCenter.fine-grained`, `com.apple.ULLAConcierge.xpc`, `com.apple.afk.user`, `com.apple.centaurid.xpc`, `com.apple.coretelephony.Identity.get`, `com.apple.driver.AppleBasebandPCI.user-access`, `com.apple.driver.AppleBasebandPCIControl.user-access`, `com.apple.driver.AppleConvergedIPCICEBB.user-access`, `com.apple.driver.AppleConvergedIPCICEBBControl.user-access`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.info`, `com.apple.nvmetunnel.allow`, `com.apple.private.AppleKMPEndpoint.user-access`, `com.apple.private.AppleSSMAEndpoint.user-access`, `com.apple.private.AppleSSMAService.user-access`, `com.apple.private.IOAESAccelerator.fdr-key-handle`, `com.apple.private.IOPortTransportAIDBusUserClient.access`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.ZhuGeInternalSupport.CopyValue`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.applesepmanager.allow`, `com.apple.private.applesmc.user-access`, `com.apple.private.domain-extension`, `com.apple.private.set-exception-port`, `com.apple.private.xpc.domain-extension`, `com.apple.stockholm.kext.entitlement`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss AppleDeviceQueryService

Seen it use too much CPU, or know what is missing here? [Open an issue about AppleDeviceQueryService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=AppleDeviceQueryService%3A%20&process=AppleDeviceQueryService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22AppleDeviceQueryService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/appledevicequeryservice.md)
