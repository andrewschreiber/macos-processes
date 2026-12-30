---
name: "com.apple.Virtualization.VirtualMachine"
summary: "Runs a virtual machine for an app that uses Apple's Virtualization framework, doing much of the host's work for the guest."
summary_basis: reported
path: "/System/Library/Frameworks/Virtualization.framework/Versions/A/XPCServices/com.apple.Virtualization.VirtualMachine.xpc/Contents/MacOS/com.apple.Virtualization.VirtualMachine"
kind: XPC service
launchd_labels: []
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: seen-on-bare-metal
seen_on_mac: ["27"]
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# com.apple.Virtualization.VirtualMachine

Runs a virtual machine for an app that uses Apple's Virtualization framework, doing much of the host's work for the guest.

| | |
|---|---|
| Kind | XPC service |
| Runs as | *Not known yet.* |
| Starts | No launchd job of its own: another program or the system starts it |
| Connected with | Docker Desktop, Colima and Lima with the vz driver, Apple's container tool, UTM and other apps that run macOS or Linux virtual machines, Claude Cowork |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Seen on a Mac, not yet in a VM (Mac: macOS 27) |
| Discuss | [GitHub issues about com.apple.Virtualization.VirtualMachine](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.VirtualMachine%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.VirtualMachine%3A%20&process=com.apple.Virtualization.VirtualMachine) |

## What it does

Eclectic Light saw this XPC service start about 0.3 seconds after an app requested a VM, as Virtual Machine Service, with separate helpers for VM installation, system events and Rosetta for Linux guests. An Apple engineer saw that each instance is tied to the app that started the VM, but calls this an implementation detail.

**History.** Apple's VZVirtualMachine class requires macOS 11 or later. A February 2021 user report names this process on macOS 11.2.2.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.Virtualization.VirtualMachine"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/Frameworks/Virtualization.framework/Versions/A/XPCServices/com.apple.Virtualization.VirtualMachine.xpc/Contents/MacOS/com.apple.Virtualization.VirtualMachine`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- The virtual machine stops, with all its apps and containers. (inferred)
- One Docker Desktop user who killed the process reported a factory reset and lost containers; another saw a new process start at once. ([reported](https://github.com/docker/for-mac/issues/5397))

## Why it gets busy

- Apple's container documentation says memory freed by Linux in the VM is not returned to macOS, because ballooning support is only partial. ([documented](https://github.com/apple/container/blob/main/docs/technical-overview.md))
- A crashed guest can keep using CPU: in one Claude Cowork report on macOS 26.3, virtual CPU threads kept spinning after a guest kernel panic. ([reported](https://github.com/anthropics/claude-code/issues/26194))
- Docker Desktop users reported constant high CPU, some with no containers running, with no confirmed cause. ([reported](https://github.com/docker/for-mac/issues/5397))
- Work inside the guest, such as builds or containers, probably shows up as this process's CPU use. (inferred)

**Normal or not?** Memory that stays high after the guest frees it is a known framework limit, not proof of a leak. High CPU while the guest never becomes usable points to a problem.

## What you can do

- With Apple's container tool, restart memory-heavy containers from time to time. **Risk:** Stops everything in the container; unsaved work can be lost. ([documented](https://github.com/apple/container/blob/main/docs/technical-overview.md))
- Lower the VM's memory limit in its app. For Colima with the vz driver, one author suggests: colima stop && colima start --memory 4 **Risk:** Stops Colima and its containers. Heavy guest work can run out of memory, and use can still climb to the new limit and stay there. ([reported](https://github.com/nagstaku/macos-container-vm-memory))
- If a macOS guest freezes at an update's reboot, update the host to macOS 27.2 and the guest to 26.7.2, which users confirmed worked. **Risk:** Updates the host system; back up the host and VM first. ([reported](https://developer.apple.com/forums/thread/848707))
- If Claude Cowork hangs with high CPU, update it. The maintainer believes version 1.1.3541 fixed the guest kernel panic. **Risk:** Can interrupt a running session; does not help other apps' VMs. ([reported](https://github.com/anthropics/claude-code/issues/26194))

## What it can reach

- **Entitlements:** 35, among them private user data (1), credentials and keys (2), kernel and hardware (3), Network and iCloud (1). They show what it may do, not what it does.
- **Network:** The guest can use a NAT connection, sharing the host's IP address, or a bridged one with its own address. Its software determines which servers it contacts.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.check-allow-on-responsible-process`

**Credentials and keys:** `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.ane.iokit-user-access`, `com.apple.developer.kernel.increased-memory-limit`, `com.apple.private.FairPlayIOKitUserClient.Virtual.access`

**Network and iCloud:** `com.apple.vm.networking`

**Other:** `adi-client`, `com.apple.aned.private.adapterWeight.allow`, `com.apple.aned.private.allow`, `com.apple.private.AppleVirtualPlatformIdentity`, `com.apple.private.PCIPassthrough.access`, `com.apple.private.amber.client`, `com.apple.private.ane.mappingMutableWeightsBuffer.allow`, `com.apple.private.ane.privileged-vm-client`, `com.apple.private.apfs.no-padding`, `com.apple.private.biometrickit.allow-match`, `com.apple.private.debug-usb.access`, `com.apple.private.fpsd.client`, `com.apple.private.ggdsw.GPUProcessProtectedContent`, `com.apple.private.hypervisor`, `com.apple.private.proreshw`, `com.apple.private.security.message-filter`, `com.apple.private.vfs.open-by-id`, `com.apple.private.virtualization`, `com.apple.private.virtualization.linux-gpu-support`, `com.apple.private.virtualization.plugin-loader`, `com.apple.private.xpc.domain-extension`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.security.hardened-process.no-guard-objects`, `com.apple.security.hypervisor`, `com.apple.security.private.Virtualization.VzDevicesMonitor.register`, `com.apple.usb.hostcontrollerinterface`, `lskdd-client`

</details>

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[Bug\]: Cloud Hypervisor kernels fail to start on macOS 27 (VZErrorDomain Code=1)](https://github.com/apple/container/issues/2360) (GitHub, 2026-10-07): Explains a crash on macOS 27.0.1 with certain custom Linux kernels.
2. [macOS guest freezes after update reboot on M4 host with Virtualization.framework](https://developer.apple.com/forums/thread/848707) (Apple Developer Forums, 2026-09): Tracks a guest freeze across host and guest builds, with a user-confirmed fix.
3. [claude cowork: VM process spins CPU indefinitely on macOS 26.3 (Apple M5)](https://github.com/anthropics/claude-code/issues/26194) (GitHub, 2026-02-16): Shows the app's log of the guest kernel panic and the maintainer's reply.
4. [macos-container-vm-memory](https://github.com/nagstaku/macos-container-vm-memory) (GitHub, 2026): Measures host memory with Colima and Lima on macOS 26.5.2 and compares another VM driver.
5. [Virtualization.framework VM execution ownership and crash reclamation on Intel macOS Monterey](https://developer.apple.com/forums/thread/848542) (Apple Developer Forums, 2026-09): An Apple engineer explains what should happen to a VM when its app dies and how to test it.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Its files on disk

## Discuss com.apple.Virtualization.VirtualMachine

Seen it use too much CPU, or know what is missing here? [Open an issue about com.apple.Virtualization.VirtualMachine](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=com.apple.Virtualization.VirtualMachine%3A%20&process=com.apple.Virtualization.VirtualMachine) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22com.apple.Virtualization.VirtualMachine%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/com.apple.virtualization.virtualmachine.md)
