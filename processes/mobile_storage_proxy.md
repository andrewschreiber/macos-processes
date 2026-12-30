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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about mobile\_storage\_proxy](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobile_storage_proxy%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobile_storage_proxy%3A%20&process=mobile_storage_proxy) |

## What it does

This root launchd daemon offers the Mach service com.apple.mobile.storage\_mounter\_proxy, links MobileStorage, DiskImages2 and RemoteXPC, and holds entitlements for mobile storage and Apple image signing. This suggests that it handles image requests arriving over a remote service connection, but no Apple page found confirms this.

**History.** The name appears in iPhone 4S logs posted in November 2012; no source was found for its arrival in macOS.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobile_storage_proxy"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobile_storage_proxy`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 13, among them protected system storage (1), credentials and keys (1), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobile.storage_mounter_proxy`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.MobileStorageMounter`

**Credentials and keys:** `com.apple.keystore.keybag.load`

**Kernel and hardware:** `com.apple.security.exception.iokit-user-client-class`

**Network and iCloud:** `com.apple.security.network.client`

**Other:** `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.img4.nonce.pdi`, `com.apple.private.mobile_storage.allowedSPI`, `com.apple.private.security.AppleImage4.user-client`, `com.apple.security.exception.files.absolute-path.read-only`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.exception.sysctl.read-only`, `com.apple.security.system-groups`, `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.mobile.storage_mounter_proxy` (daemon): `/System/Library/LaunchDaemons/com.apple.mobile.storage_mounter_proxy.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [gist:4118235](https://gist.github.com/4118235) (gist.github.com, 2012-11-20): An iPhone log, not a Mac log, that shows its lookup and mount errors next to those of MobileStorageMounter.

## Not known yet

- Result of removing it
- What stops working without it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mobile\_storage\_proxy

Seen it use too much CPU, or know what is missing here? [Open an issue about mobile\_storage\_proxy](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobile_storage_proxy%3A%20&process=mobile_storage_proxy) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobile_storage_proxy%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobile_storage_proxy.md)
