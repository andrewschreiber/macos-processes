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

| | |
|---|---|
| Kind | helper |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | macOS virtual machines on Apple silicon, iCloud and Apple Account sign-in inside a macOS VM, Apps that use Apple's Virtualization framework, such as Tart, UTM and Parallels Desktop |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.Virtualization.AppleVirtualPlatformIdentity](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.AppleVirtualPlatformIdentity%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.AppleVirtualPlatformIdentity%3A%20&process=com.apple.Virtualization.AppleVirtualPlatformIdentity) |

## What it does

It is a plug-in in Apple's private AppleVirtualPlatform framework and links the Virtualization framework. Its entitlements cover device attestation, activation identifiers, virtual machine support in Apple's identity service (IDS), and guest-to-host messages, but Apple's documentation of VM identities does not name it.

**History.** macOS 15 added VM identities based on the host's Secure Enclave and iCloud support in macOS guests. No source says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVirtualPlatform.Identity.Virtio"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/PlugIns/com.apple.AppleVirtualPlatform.Identity.Virtio.vzplugin/Contents/MacOS/com.apple.Virtualization.AppleVirtualPlatformIdentity`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably iCloud and Apple Account services inside macOS virtual machines. (inferred)
- Probably a macOS guest's proof of which device it is and what it booted. (inferred)

## Why it gets busy

- A macOS virtual machine is starting. One developer's timeline shows the service completing boot attestation during a guest boot. ([reported](https://developer.apple.com/forums/thread/848707))
- Probably when a VM needs a new identity, after a move to another Mac or when a second copy starts while the first is running. Apple does not document this process's part. ([inferred](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md))

## What you can do

- If a VM on a headless host with macOS 15 or later fails to start with "Failed to generate keypair" or "Interaction is not allowed with the Security Server", log in to the host's desktop once, then run: security unlock-keychain login.keychain **Risk:** Other software in the account may reach the unlocked login keychain more easily. A password passed with -p can end up in shell history. ([reported](https://tart.run/faq/))
- If iCloud stops syncing in a VM after a move to another Mac or running a second copy, sign in to iCloud again inside that VM. **Risk:** Services tied to the old identity may treat the VM as a different device. ([documented](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md))
- If iCloud is not available in a VM upgraded from an older macOS, create a new VM from a macOS 15 or later .ipsw image and move the data over. **Risk:** You must migrate apps and data yourself. Keep the old VM until you have checked the new one. ([documented](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md))

## What it can reach

- **Entitlements:** 9, among them credentials and keys (2), Network and iCloud (1). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.ids.vm`

**Other:** `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.AppleVirtualPlatformIdentity`, `com.apple.private.AppleVirtualPlatformIdentity.GuestToHost`, `com.apple.security.attestation.access`, `com.apple.security.hardened-process`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [The virtual machine failed to start ghcr.io/cirruslabs/macos-sequoia-xcode:16.4](https://github.com/openai/tart/issues/1067) (GitHub, 2025-05-06): Logs from the framework's Identity category beside a key generation failure, with mixed results for several workarounds.
2. [Using iCloud with macOS virtual machines](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.md) (Apple Developer Documentation): Apple's rules for when a VM gets or changes identity, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- What it connects to
- Its files on disk

## Discuss com.apple.Virtualization.AppleVirtualPlatformIdentity

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Virtualization.AppleVirtualPlatformIdentity](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.AppleVirtualPlatformIdentity%3A%20&process=com.apple.Virtualization.AppleVirtualPlatformIdentity) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.AppleVirtualPlatformIdentity%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.virtualization.applevirtualplatformidentity-applevirtualplatform.md)
