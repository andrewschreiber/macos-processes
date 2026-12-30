---
name: "accessoryd"
summary: "Probably manages connections to hardware accessories, checks their authentication, and passes accessory information to other parts of macOS."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreAccessories.framework/Support/accessoryd"
kind: daemon
launchd_labels: ["com.apple.accessoryd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# accessoryd

Probably manages connections to hardware accessories, checks their authentication, and passes accessory information to other parts of macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about accessoryd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryd%3A%20&process=accessoryd) |

## What it does

This root launchd daemon in Apple's private CoreAccessories framework has Mach services for accessory connection information, External Accessory, HID, Now Playing and accessory transport, and entitlements for USB authentication and Apple's authentication coprocessor driver. It is not accessoryupdaterd, which appears in many reports of high CPU use.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessoryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAccessories.framework/Support/accessoryd`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

- On iOS, a developer found that with this job disabled, CoreAccessories could not open its transport server, so accessory identification could not start; not tested on a Mac. ([reported](https://github.com/tiann/iDroid/pull/2707))
- Mac features that rely on its External Accessory, HID or Now Playing services would probably lose their accessory connection. (inferred)

## What it can reach

- **Entitlements:** 19, among them credentials and keys (3), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessories.connection-info-server`, `com.apple.accessories.externalaccessory-server`, `com.apple.accessories.hid`, `com.apple.accessories.now-playing`, `com.apple.accessories.transport-server`.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.class.wku`, `com.apple.keystore.sik.access`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.hid.manager.user-access-device`, `com.apple.iokit.IOPort.user-access`, `com.apple.private.hid.client.event-monitor`

**Other:** `application-identifier`, `com.apple.USBCEntitlement`, `com.apple.developer.hardened-process`, `com.apple.driver.AppleAuthCP.user-access`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.accessories.transport-client`, `com.apple.private.notificationcenter-system`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.usb.authentication`

</details>

## launchd jobs

- `com.apple.accessoryd` (daemon): `/System/Library/LaunchDaemons/com.apple.accessoryd.plist`

## Security history

- [CVE-2026-132467](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to cause unexpected system termination or corrupt process memory. Apple names the component, not accessoryd itself. Apple names the component CoreAccessories, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [location: let iOS use connected GPS accessories alongside Android location](https://github.com/tiann/iDroid/pull/2707) (GitHub, 2026-12-16): Shows that on iOS an iAP2 accessory needs accessoryd's Mach services to be identified.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss accessoryd

Seen it use too much CPU, or know what is missing here? [Open an issue about accessoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryd%3A%20&process=accessoryd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/accessoryd.md)
