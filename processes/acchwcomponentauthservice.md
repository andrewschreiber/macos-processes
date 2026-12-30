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

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about ACCHWComponentAuthService](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ACCHWComponentAuthService%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ACCHWComponentAuthService%3A%20&process=ACCHWComponentAuthService) |

## What it does

This XPC service, for which no launchd job was found, has entitlements for Apple's authentication coprocessor driver (AppleAuthCP), attestation and device activation data. Search results for iOS material link the name to battery authentication, but those pages could not be opened, and no source found confirms which parts it checks on a Mac.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.ACCHWComponentAuthService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreAccessories.framework/Versions/A/XPCServices/ACCHWComponentAuthService.xpc/Contents/MacOS/ACCHWComponentAuthService`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What it can reach

- **Entitlements:** 12, among them credentials and keys (3), kernel and hardware (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.class.wku`, `com.apple.keystore.sik.access`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.driver.AppleAuthCP.i2c.user-access`, `com.apple.driver.AppleAuthCP.user-access`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`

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

## Discuss ACCHWComponentAuthService

Seen it use too much CPU, or know what is missing here? [Open an issue about ACCHWComponentAuthService](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=ACCHWComponentAuthService%3A%20&process=ACCHWComponentAuthService) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22ACCHWComponentAuthService%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/acchwcomponentauthservice.md)
