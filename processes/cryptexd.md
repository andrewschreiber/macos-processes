---
name: "cryptexd"
summary: "Manages cryptexes, sealed disk images that hold Safari, WebKit and other replaceable parts of macOS."
summary_basis: documented
path: "/usr/libexec/cryptexd"
kind: daemon
launchd_labels: ["com.apple.security.cryptexd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# cryptexd

Manages cryptexes, sealed disk images that hold Safari, WebKit and other replaceable parts of macOS.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | Restarted under conditions |
| Connected with | Background Security Improvements, Rapid Security Response (the older name), Safari and WebKit updates |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about cryptexd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cryptexd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cryptexd%3A%20&process=cryptexd) |

## What it does

macOS grafts a cryptex, which has its own file system, into the file system instead of mounting it as a normal volume. The daemon's entitlements cover grafting disk images, loading and unloading trust caches, and access to Preboot, where Apple keeps the cryptexes that Background Security Improvements can patch.

**History.** Cryptexes first appeared on Apple's Security Research Device, a customized iPhone. They came to macOS in late versions of Monterey, and Ventura moved Safari and the dyld caches into them. The man page is dated October 19, 2018.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.security.cryptexd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/cryptexd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.6 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.5 to 2.6 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably installing and removing Background Security Improvements. No source describes a Mac running without cryptexd. ([inferred](https://support.apple.com/guide/security/sec87fc038c2/1/web/1))

## Why it gets busy

- Probably when a Background Security Improvement is installed or removed, which changes the system cryptexes. ([inferred](https://support.apple.com/guide/security/sec87fc038c2/1/web/1))

**Normal or not?** Its launchd job runs it as root and keeps it alive, so seeing it all the time is expected. The Apple copy is at /usr/libexec/cryptexd with the signing identifier com.apple.security.cryptexd.

## What it can reach

- **Privacy:** Apple lets it use without asking you: `kTCCServiceSystemPolicySysAdminFiles`.
- **Entitlements:** 41, among them private user data (1), protected system storage (5), security controls (1), credentials and keys (4), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.security.cryptex.xpc`, `com.apple.security.cryptexd`.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.private.security.storage.Cryptex`, `com.apple.private.security.storage.dyld-closure`, `com.apple.rootless.install`, `com.apple.rootless.restricted-block-devices`, `com.apple.rootless.volume.Preboot`

**Security controls:** `com.apple.private.amfi.can-load-trust-cache`

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.private.applecredentialmanager.allow`, `com.apple.private.system-keychain`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.private.RemoteServiceDiscovery.device-admin`, `com.apple.private.apfs.get-graft-info`, `com.apple.private.cryptexd-rsr-write`, `com.apple.private.diskimages.kext.user-client-access`, `com.apple.private.img4.nonce.cryptex`, `com.apple.private.img4.nonce.cryptex1.generic`, `com.apple.private.img4.nonce.cryptex1.generic.erm`, `com.apple.private.img4.nonce.cryptex1.simulator`, `com.apple.private.img4.nonce.cryptex1.supplemental`, `com.apple.private.img4.nonce.ddi`, `com.apple.private.img4.nonce.ephemeral-cryptex`, `com.apple.private.img4.nonce.pdi`, `com.apple.private.pmap.load-trust-cache`, `com.apple.private.security.AppleImage4.user-client`, `com.apple.private.security.disk-device-access`, `com.apple.private.security.register-profile`, `com.apple.private.unload-trust-cache`, `com.apple.private.vfs.graftdmg`, `com.apple.private.vfs.graftdmg-skip-auth`, `com.apple.private.xpc.allowed-launch-types`, `com.apple.private.xpc.cryptex.terminate`, `com.apple.private.xpc.launchd.job-manager`, `com.apple.private.xpc.launchd.load-jetsam-properties-path`, `com.apple.private.xpc.launchd.persist-to-boot-mode`, `com.apple.private.xpc.launchd.storage-mounter`, `com.apple.runningboard.terminateprocess`, `com.apple.security.hardened-process`, `com.apple.security.hardened-process.checked-allocations`, `com.apple.watchdogd.runtime-opt-in`

</details>

## Files

- `/System/Volumes/Preboot/[UUID]/cryptex1/current`: Disk images and related files of the system cryptexes, as found in Ventura. ([source](https://eclecticlight.co/2023/04/05/how-cryptexes-are-changing-macos-ventura/))
- `/System/Cryptexes/`: Symbolic links to cryptex content on the Preboot volume. ([source](https://support.apple.com/guide/deployment/dep93ff7ea78/web))
- `/var/run/com.apple.security.cryptexd/`: Reported in Ventura as a likely graft location for Rapid Security Responses. One reader also found paths below it in the shell PATH. ([source](https://eclecticlight.co/2023/04/05/how-cryptexes-are-changing-macos-ventura/))

## Management profile keys

- `SoftwareUpdateSettings: AutomaticActions.InstallSecurityUpdate`: A declarative setting, not a switch for cryptexd. AlwaysOn or AlwaysOff locks automatic installation of Background Security Improvements against user changes. ([source](https://support.apple.com/guide/deployment/dep93ff7ea78/web))
- `SoftwareUpdateSettings: RapidSecurityResponse.Enable`: Declarative. False stops users from installing Background Security Improvements manually. ([source](https://support.apple.com/guide/deployment/dep93ff7ea78/web))
- `SoftwareUpdateSettings: RapidSecurityResponse.EnableRollback`: Declarative. False stops users from removing installed Background Security Improvements. ([source](https://support.apple.com/guide/deployment/dep93ff7ea78/web))

## launchd jobs

- `com.apple.security.cryptexd` (daemon): `/System/Library/LaunchDaemons/com.apple.security.cryptexd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Which cryptexes does macOS Tahoe load?](https://eclecticlight.co/2026/01/19/which-cryptexes-does-macos-tahoe-load/) (The Eclectic Light Company, 2026-01-19): Lists the cryptexes macOS 26.2 loads, including 28 extra ones for Apple Intelligence.
2. [Cryptexes, AI and Creedence Clearwater Revival](https://eclecticlight.co/2025/07/09/cryptexes-ai-and-creedence-clearwater-revival/) (The Eclectic Light Company, 2025-07-09): Shows log entries for grafting and explains the volumes named Creedence and Revival.
3. [How Cryptexes are changing macOS Ventura](https://eclecticlight.co/2023/04/05/how-cryptexes-are-changing-macos-ventura/) (The Eclectic Light Company, 2023-04-05): Gives cryptex paths on disk and when they load during startup.
4. [Cryptex: how a custom iPhone is changing macOS updates](https://eclecticlight.co/2022/11/16/cryptex-how-a-custom-iphone-is-changing-macos-updates/) (The Eclectic Light Company, 2022-11-16): Explains the origin of cryptexes and what each disk image held in macOS 13.0.1.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Fixes specific to this process
- What it connects to

## Discuss cryptexd

Seen it use too much CPU, or know what is missing here? [Open an issue about cryptexd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=cryptexd%3A%20&process=cryptexd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22cryptexd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/cryptexd.md)
