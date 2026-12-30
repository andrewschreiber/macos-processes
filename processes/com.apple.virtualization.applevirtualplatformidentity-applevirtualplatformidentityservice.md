---
name: "com.apple.Virtualization.AppleVirtualPlatformIdentity"
summary: "Probably gives macOS VMs their own device identity. One host log shows it requesting a client certificate during a VM app's DeviceCheck."
summary_basis: inferred
path: "/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/XPCServices/AppleVirtualPlatformIdentityService.xpc/Contents/MacOS/com.apple.Virtualization.AppleVirtualPlatformIdentity"
kind: XPC service
launchd_labels: []
macos_versions: ["15","26","27"]
macos_versions_without: ["13","14"]
runs_on: seen-in-vm
seen_on_mac: []
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Virtualization.AppleVirtualPlatformIdentity

Probably gives macOS VMs their own device identity. One host log shows it requesting a client certificate during a VM app's DeviceCheck.

| | |
|---|---|
| Kind | XPC service |
| Runs as | root, logged-in user |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | macOS virtual machines on Apple silicon, Apple Account and iCloud sign-in inside a macOS VM, DeviceCheck in apps that run inside a macOS VM, VM apps such as Parallels Desktop, UTM and Tart |
| macOS versions | 15, 26, 27. Not in 13, 14 |
| Runs on | Seen in a VM, not yet on a Mac (VM: macOS 26, 27) |
| Discuss | [GitHub issues about com.apple.Virtualization.AppleVirtualPlatformIdentity](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.AppleVirtualPlatformIdentity%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.AppleVirtualPlatformIdentity%3A%20&process=com.apple.Virtualization.AppleVirtualPlatformIdentity) |

## What it does

This XPC service in Apple's private AppleVirtualPlatform framework has entitlements for device identifiers, attestation and the system keychain, and one named GuestToHost. User reports show it in host logs, and its signing identifier or an Apple Virtual Platform identity service in guest logs.

**History.** Apple added VM identities derived from the host's Secure Enclave, with iCloud support in VMs, in macOS 15. No source found says when this process first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.AppleVirtualPlatform.IdentityService"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/AppleVirtualPlatform.framework/Versions/A/XPCServices/AppleVirtualPlatformIdentityService.xpc/Contents/MacOS/com.apple.Virtualization.AppleVirtualPlatformIdentity`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 10.8 MB in 4 copies |
| CPU time, idle desktop | 0.08 s in 30 minutes, 0.23 s in the first hour after startup |
| Wakeups, idle desktop | 25 in 30 minutes |
| Memory, login screen | 2.1 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably DeviceCheck in apps inside a macOS VM. ([inferred](https://github.com/openai/codex/issues/49556))
- Probably Apple Account and iCloud sign-in inside a macOS VM, which depend on its identity. ([inferred](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.json))

## Why it gets busy

- An app inside a macOS VM asks for a DeviceCheck token, as seen in a host log. ([reported](https://github.com/openai/codex/issues/49556))
- Probably when a VM gets a new identity, for example after a move to another Mac or when a second clone starts beside the first. Apple does not document this process's part. ([inferred](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.json))

## What you can do

- If ChatGPT or Codex in a macOS VM fails with a DeviceCheck error, update it. Two users said version 26.1209.41427 ended the error. **Risk:** Low, but it may not help other apps that use DeviceCheck. ([reported](https://github.com/openai/codex/issues/51667))
- If a macOS 27.2 guest cannot get its attestation certificate (error -25308), test a guest on 27.3. One user saw 27.3 beta 2 work where 27.2.1 failed on the same host. **Risk:** One person's test, without Apple Account sign-in. Copy the VM before you update it. ([reported](https://github.com/openai/tart/issues/1420))
- If iCloud fails in a VM upgraded from macOS 14 or earlier, create a new VM from a macOS 15 or later restore image. **Risk:** You must move your data to the new VM. ([documented](https://developer.apple.com/tutorials/data/documentation/virtualization/using-icloud-with-macos-virtual-machines.json))

## What it can reach

- **Entitlements:** 10, among them credentials and keys (3), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** In one host log, mobileactivationd recorded this process's certificate request, and a request to Apple then succeeded. The report does not show this process connecting itself.

<details><summary>All entitlements</summary>

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Network and iCloud:** `com.apple.private.ids.vm`

**Other:** `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.private.AppleVirtualPlatformIdentity`, `com.apple.private.AppleVirtualPlatformIdentity.GuestToHost`, `com.apple.security.attestation.access`, `com.apple.security.hardened-process`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[macOS VM\] Codex messages blocked after updating to 26.1002.52244](https://github.com/openai/codex/issues/51667) (GitHub, 2026-10-07): Many users compare VM identity errors, keychain error -25308 and the app versions that ended the problem.
2. [Xcode / Apple Account sign-in fails in macOS 27.2 guest: apsd disabled in image, and apsd can't get a BAA identity (errSecInteractionNotAllowed)](https://github.com/openai/tart/issues/1420) (GitHub, 2026-11-08): Guest logs of failed VM attestation, and a test of 27.2.1 against 27.3 beta 2.
3. [\[macOS VM\] Fixed 1-second DeviceCheck timeout is too tight for virtualization overhead, preventing dot loading](https://github.com/openai/codex/issues/49556) (GitHub, 2026-09-30): Timeline of guest and host logs showing when this process asks for a certificate.

## Not known yet

- Result of removing it
- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss com.apple.Virtualization.AppleVirtualPlatformIdentity

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Virtualization.AppleVirtualPlatformIdentity](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.AppleVirtualPlatformIdentity%3A%20&process=com.apple.Virtualization.AppleVirtualPlatformIdentity) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.AppleVirtualPlatformIdentity%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.virtualization.applevirtualplatformidentity-applevirtualplatformidentityservice.md)
