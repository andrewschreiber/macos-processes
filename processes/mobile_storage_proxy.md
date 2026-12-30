---
name: "mobile_storage_proxy"
summary: "Probably passes requests to mount special Apple-signed disk images, such as developer disk images, to the system's mobile storage mounter."
summary_basis: inferred
path: "/usr/libexec/mobile_storage_proxy"
kind: daemon
launchd_labels: ["com.apple.mobile.storage_mounter_proxy"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobile\_storage\_proxy

Probably passes requests to mount special Apple-signed disk images, such as developer disk images, to the system's mobile storage mounter.

macOS 13 to 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mobile_storage_proxy)

## Is mobile\_storage\_proxy a virus?

The genuine mobile\_storage\_proxy is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobile_storage_proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobile_storage_proxy`.

## What does mobile\_storage\_proxy do?

This root launchd daemon offers the Mach service com.apple.mobile.storage\_mounter\_proxy, links MobileStorage, DiskImages2 and RemoteXPC, and holds entitlements for mobile storage and Apple image signing. This suggests that it handles image requests arriving over a remote service connection, but no Apple page found confirms this.

**Starts.** On demand.

**History.** The name appears in iPhone 4S logs posted in November 2012; no source was found for its arrival in macOS.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.storage_mounter_proxy`.

<details><summary>All 13 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.MobileStorageMounter`

**Credentials and keys**

- `com.apple.keystore.keybag.load`

**Kernel and hardware**

- `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud**

- `com.apple.security.network.client`

**Other**

- `com.apple.private.RemoteServiceDiscovery.device-admin`
- `com.apple.private.img4.nonce.pdi`
- `com.apple.private.mobile_storage.allowedSPI`
- `com.apple.private.security.AppleImage4.user-client`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.exception.sysctl.read-only`
- `com.apple.security.system-groups`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.mobile.storage_mounter_proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.storage_mounter_proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [gist:4118235](https://gist.github.com/4118235) (gist.github.com, 2012-11-20): An iPhone log, not a Mac log, that shows its lookup and mount errors next to those of MobileStorageMounter.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mobile\_storage\_proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobile_storage_proxy%3A%20&process=mobile_storage_proxy) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobile_storage_proxy%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
