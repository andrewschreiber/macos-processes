---
name: "com.apple.Virtualization.AppleVirtualPlatformIdentity"
summary: "Probably gives each macOS virtual machine a device identity, based on the host's Secure Enclave, for iCloud and boot attestation."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/PlugIns/com.apple.AppleVirtualPlatform.Identity.Virtio.vzplugin/Contents/MacOS/com.apple.Virtualization.AppleVirtualPlatformIdentity"
kind: helper
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Virtualization.AppleVirtualPlatformIdentity

Probably gives each macOS virtual machine a device identity, based on the host's Secure Enclave, for iCloud and boot attestation.

macOS 15, 26, 27 · Seen on a Mac, not yet in a VM · helper

[Web page with charts](https://usesour.com/docs/macos/com.apple.virtualization.applevirtualplatformidentity-applevirtualplatform)

## Why it gets busy

- A macOS virtual machine is starting. One developer's timeline shows the service completing boot attestation during a guest boot. ([developer.apple.com](https://developer.apple.com/forums/thread/848707), reported)
- Probably when a VM needs a new identity, after a move to another Mac or when a second copy starts while the first is running. Apple does not document this process's part. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md), inferred)

## What you can do

- If a VM on a headless host with macOS 15 or later fails to start with "Failed to generate keypair" or "Interaction is not allowed with the Security Server", log in to the host's desktop once, then run: security unlock-keychain login.keychain **Risk:** Other software in the account may reach the unlocked login keychain more easily. A password passed with -p can end up in shell history. ([tart.run](https://tart.run/faq/), reported)
- If iCloud stops syncing in a VM after a move to another Mac or running a second copy, sign in to iCloud again inside that VM. **Risk:** Services tied to the old identity may treat the VM as a different device. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md), documented)
- If iCloud is not available in a VM upgraded from an older macOS, create a new VM from a macOS 15 or later .ipsw image and move the data over. **Risk:** You must migrate apps and data yourself. Keep the old VM until you have checked the new one. ([developer.apple.com](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md), documented)

## Is com.apple.Virtualization.AppleVirtualPlatformIdentity a virus?

The genuine com.apple.Virtualization.AppleVirtualPlatformIdentity is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVirtualPlatform.Identity.Virtio"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/PlugIns/com.apple.AppleVirtualPlatform.Identity.Virtio.vzplugin/Contents/MacOS/com.apple.Virtualization.AppleVirtualPlatformIdentity`.

## Can I disable com.apple.Virtualization.AppleVirtualPlatformIdentity?

- Probably iCloud and Apple Account services inside macOS virtual machines. (inferred)
- Probably a macOS guest's proof of which device it is and what it booted. (inferred)

## What does com.apple.Virtualization.AppleVirtualPlatformIdentity do?

It is a plug-in in Apple's private AppleVirtualPlatform framework and links the Virtualization framework. Its entitlements cover device attestation, activation identifiers, virtual machine support in Apple's identity service (IDS), and guest-to-host messages, but Apple's documentation of VM identities does not name it.

**Starts.** No launchd job of its own: another program or the system starts it.

**Connected with.** macOS virtual machines on Apple silicon, iCloud and Apple Account sign-in inside a macOS VM, Apps that use Apple's Virtualization framework, such as Tart, UTM and Parallels Desktop.

**History.** macOS 15 added VM identities based on the host's Secure Enclave and iCloud support in macOS guests. No source says when this process first appeared.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 15, 26, 27. Not in 13, 14
- **Mac or VM:** Seen on a Mac, not yet in a VM (Mac: macOS 27)

## What it can reach

- **Entitlements:** 9, among them credentials and keys (2), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All 9 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.ids.vm`

**Other**

- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.private.AppleVirtualPlatformIdentity`
- `com.apple.private.AppleVirtualPlatformIdentity.GuestToHost`
- `com.apple.security.attestation.access`
- `com.apple.security.hardened-process`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [The virtual machine failed to start ghcr.io/cirruslabs/macos-sequoia-xcode:16.4](https://github.com/openai/tart/issues/1067) (GitHub, 2025-05-06): Logs from the framework's Identity category beside a key generation failure, with mixed results for several workarounds.
2. [Using iCloud with macOS virtual machines](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md) (Apple Developer Documentation): Apple's rules for when a VM gets or changes identity, without naming the process.

## What is missing

How to tell normal work from a problem, a supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about com.apple.Virtualization.AppleVirtualPlatformIdentity](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.AppleVirtualPlatformIdentity%3A%20&process=com.apple.Virtualization.AppleVirtualPlatformIdentity) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.AppleVirtualPlatformIdentity%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
