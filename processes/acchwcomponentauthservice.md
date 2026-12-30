---
name: "ACCHWComponentAuthService"
summary: "Helper in Apple's private CoreAccessories framework that probably checks that Apple hardware parts and accessories are authentic."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/CoreAccessories.framework/Versions/A/XPCServices/ACCHWComponentAuthService.xpc/Contents/MacOS/ACCHWComponentAuthService"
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

# ACCHWComponentAuthService

Helper in Apple's private CoreAccessories framework that probably checks that Apple hardware parts and accessories are authentic.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · XPC service

[Web page with charts](https://usesour.com/docs/macos/acchwcomponentauthservice)

## Is ACCHWComponentAuthService a virus?

The genuine ACCHWComponentAuthService is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.ACCHWComponentAuthService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAccessories.framework/Versions/A/XPCServices/ACCHWComponentAuthService.xpc/Contents/MacOS/ACCHWComponentAuthService`.

## What does ACCHWComponentAuthService do?

This XPC service, for which no launchd job was found, has entitlements for Apple's authentication coprocessor driver (AppleAuthCP), attestation and device activation data. Search results for iOS material link the name to battery authentication, but those pages could not be opened, and no source found confirms which parts it checks on a Mac.

**Starts.** No launchd job of its own: another program or the system starts it.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 12, among them credentials and keys (3), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All 12 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.class.wku`
- `com.apple.keystore.sik.access`
- `keychain-access-groups`

**Kernel and hardware**

- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.driver.AppleAuthCP.i2c.user-access`
- `com.apple.driver.AppleAuthCP.user-access`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.ZhuGeSupport.CopyValue`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.mach-lookup.global-name`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about ACCHWComponentAuthService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ACCHWComponentAuthService%3A%20&process=ACCHWComponentAuthService) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ACCHWComponentAuthService%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
