---
name: "corerepaird"
summary: "Probably the background service behind Repair Assistant and parts checks, apparently handling calibration and pairing of replaced hardware parts."
summary_basis: inferred
path: "/usr/libexec/corerepaird"
kind: daemon
launchd_labels: ["com.apple.corerepaird"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# corerepaird

Probably the background service behind Repair Assistant and parts checks, apparently handling calibration and pairing of replaced hardware parts.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup |
| Connected with | Repair Assistant, Parts & Service in System Settings \> General \> About |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about corerepaird](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corerepaird%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corerepaird%3A%20&process=corerepaird) |

## What it does

This launchd daemon runs as root and starts at load, so it is expected even on a Mac that was never repaired. It links Apple's private CoreRepairCore framework, offers Mach services for diagnostics, intent and preflight control, and has entitlements for battery data, the Secure Enclave, NVRAM, boot policy and APFS snapshots; Apple does not document it by name, so its link to Repair Assistant is inferred from these facts.

**History.** Repair Assistant for Mac requires macOS Tahoe 26 or later and Apple silicon. No source found says when this daemon first appeared.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.corerepaird"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/corerepaird`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Memory, login screen | 2.1 to 2.2 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.corerepaird`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Probably Repair Assistant could not calibrate a replaced part, and Parts & Service information could be missing or incomplete. (inferred)

## Why it gets busy

- Probably when Repair Assistant is finishing a repair, which includes getting calibration information from Apple and restarting the Mac. ([inferred](https://support.apple.com/en-us/123128))

## What you can do

- If a replaced part is not calibrated, click Restart & Finish Repair in System Settings \> General \> About \> Parts & Service. If asked for a software update, install it and try again. **Risk:** The Mac restarts, so save your work. If the repair cannot finish, the part may not perform as expected. ([documented](https://support.apple.com/en-us/123128))
- If Parts & Service says it is disabled because security settings were modified, install the latest macOS updates and restart. Turn System Integrity Protection back on if it was off. **Risk:** The Mac restarts, so save your work. ([documented](https://support.apple.com/en-au/123123))

## What it can reach

- **Privacy:** Apple lets it use without asking you: keyboard and mouse events.
- **Entitlements:** 46, among them private user data (1), protected system storage (1), security controls (1), credentials and keys (4), kernel and hardware (6), Network and iCloud (2). They show what it may do, not what it does.
- **Mach services:** `com.apple.corerepair`, `com.apple.corerepair.diagnostics-controller`, `com.apple.corerepair.intentControl`, `com.apple.corerepair.preflightControl`.
- **Network:** Apple says Repair Assistant needs internet to get calibration information from Apple. This daemon probably takes part, but no source names the hosts or confirms its own connections.

<details><summary>All entitlements</summary>

**Private user data:** `com.apple.private.tcc.allow`

**Protected system storage:** `com.apple.rootless.volume.iSCHardware`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.class.wku`, `com.apple.keystore.fdr-access`, `com.apple.keystore.sik.access`, `keychain-access-groups`

**Kernel and hardware:** `com.apple.hid.manager.user-access-protected`, `com.apple.private.iokit.batterydataprecise`, `com.apple.private.iokit.batterydateoffirstuse`, `com.apple.private.iokit.nvram-write-access`, `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.developer.networking.wifi-info`, `com.apple.private.CoreRepairCore.network`

**Other:** `com.apple.AppleNVMeEAN.allow`, `com.apple.aop.user-client`, `com.apple.frontboard.shutdown`, `com.apple.libFDR.AllowIdentifierOverride`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.spi`, `com.apple.nfcd.hwmanager`, `com.apple.nfcd.info`, `com.apple.private.IOAESAccelerator.fdr-key-handle`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.PurpleReverseProxy.allowed`, `com.apple.private.ZhuGeInternalSupport.CopyValue`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.apfs.revert-to-snapshot`, `com.apple.private.applesepmanager.allow`, `com.apple.private.applesmc.user-access`, `com.apple.private.bindfs-allow`, `com.apple.private.core-repair`, `com.apple.private.corerepair.control-input-device`, `com.apple.private.corerepair.fdr`, `com.apple.private.corerepair.preflight`, `com.apple.private.corerepair.xpc`, `com.apple.private.img4.nonce.pdi`, `com.apple.private.img4.nonce.trust-cache`, `com.apple.private.security.AppleImage4.user-client`, `com.apple.private.security.disk-device-access`, `com.apple.private.vfs.snapshot`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.storage.spinandd`, `com.apple.wifi.manager-access`

</details>

## launchd jobs

- `com.apple.corerepaird` (daemon): `/System/Library/LaunchDaemons/com.apple.corerepaird.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Use Repair Assistant to finish a Mac repair](https://support.apple.com/en-us/123128) (Apple Support, 2026-11-13): Lists qualifying parts per Mac model and the steps to finish a repair, without naming the daemon.

## Not known yet

- A supported way to turn it off
- How to tell normal work from a problem
- Its files on disk

## Discuss corerepaird

Seen it use too much CPU, or know what is missing here? [Open an issue about corerepaird](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=corerepaird%3A%20&process=corerepaird) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22corerepaird%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/corerepaird.md)
