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

macOS 13 to 27 · Seen on a Mac, not yet in a VM · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/accessoryd)

## Is accessoryd a virus?

The genuine accessoryd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.accessoryd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAccessories.framework/Support/accessoryd`.

## Can I disable accessoryd?

- On iOS, a developer found that with this job disabled, CoreAccessories could not open its transport server, so accessory identification could not start; not tested on a Mac. ([github.com](https://github.com/tiann/iDroid/pull/2707), reported)
- Mac features that rely on its External Accessory, HID or Now Playing services would probably lose their accessory connection. (inferred)

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does accessoryd do?

This root launchd daemon in Apple's private CoreAccessories framework has Mach services for accessory connection information, External Accessory, HID, Now Playing and accessory transport, and entitlements for USB authentication and Apple's authentication coprocessor driver. It is not accessoryupdaterd, which appears in many reports of high CPU use.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 19, among them credentials and keys (3), kernel and hardware (3). They show what it may do, not what it does.
- **Mach services:** `com.apple.accessories.connection-info-server`, `com.apple.accessories.externalaccessory-server`, `com.apple.accessories.hid`, `com.apple.accessories.now-playing`, `com.apple.accessories.transport-server`.

<details><summary>All 19 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.class.wku`
- `com.apple.keystore.sik.access`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.hid.manager.user-access-device`
- `com.apple.iokit.IOPort.user-access`
- `com.apple.private.hid.client.event-monitor`

**Other**

- `application-identifier`
- `com.apple.USBCEntitlement`
- `com.apple.developer.hardened-process`
- `com.apple.driver.AppleAuthCP.user-access`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.private.accessories.transport-client`
- `com.apple.private.notificationcenter-system`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.usb.authentication`

</details>

## launchd jobs

- `com.apple.accessoryd` (daemon): `/System/Library/LaunchDaemons/com.apple.accessoryd.plist`

## Security history

- [CVE-2026-132467](https://support.apple.com/en-us/150143), fixed in macOS Golden Gate 27.3: An app may be able to cause unexpected system termination or corrupt process memory. Apple names the component, not accessoryd itself. Apple names the component CoreAccessories, not this process.

## Discussion elsewhere

1. [location: let iOS use connected GPS accessories alongside Android location](https://github.com/tiann/iDroid/pull/2707) (GitHub, 2026-12-16): Shows that on iOS an iAP2 accessory needs accessoryd's Mach services to be identified.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about accessoryd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=accessoryd%3A%20&process=accessoryd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22accessoryd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
