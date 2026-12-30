---
name: "mobilerepaird"
summary: "Probably checks whether parts such as the battery, display and lid angle sensor are genuine and correctly repaired."
summary_basis: inferred
path: "/usr/libexec/mobilerepaird"
kind: agent
launchd_labels: ["com.apple.mobilerepaird"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mobilerepaird

Probably checks whether parts such as the battery, display and lid angle sensor are genuine and correctly repaired.

| | |
|---|---|
| Kind | agent |
| Runs as | the logged-in user |
| Starts | At login |
| Connected with | Parts & Service in System Settings \> General \> About (probable), Notifications about unknown parts after a repair (probable), Repair Assistant (possible) |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Macs and VMs (Mac: macOS 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about mobilerepaird](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobilerepaird%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobilerepaird%3A%20&process=mobilerepaird) |

## What it does

This launchd agent runs as the logged-in user, starts when its job loads, links CoreRepairCore and CoreRepairKit, and has entitlements for repair attestation, battery health state, follow-up items and user notifications. A developer who examined the job reports that it matches Apple battery, display and lid angle sensor parts; no Apple page found names the process, so its link to Parts & Service is an inference.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.mobilerepaird"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/mobilerepaird`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.03 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Probably notifications about unknown or unfinished parts after a repair; no source found has tested this on a Mac. (inferred)

## What it can reach

- **Entitlements:** 31, among them security controls (1), credentials and keys (2), kernel and hardware (4), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.mobilerepaird`.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.fdr-access`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.private.iokit.battery-shipping-charge-limit`, `com.apple.private.iokit.batteryhealthstate`, `com.apple.security.exception.iokit-user-client-class`, `com.apple.security.iokit-user-client-class`

**Network and iCloud:** `com.apple.private.device-configuration.effective-configuration-ids.read`

**Other:** `com.apple.aop.user-client`, `com.apple.mobileactivationd.device-identifiers`, `com.apple.mobileactivationd.deviceidentity-allowlist-exempt`, `com.apple.mobileactivationd.spi`, `com.apple.private.IOAESAccelerator.fdr-key-handle`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.applesepmanager.allow`, `com.apple.private.corerepair.attestation`, `com.apple.private.corerepair.control-boot-intent`, `com.apple.private.corerepair.fdr`, `com.apple.private.corerepair.xpc`, `com.apple.private.exclaves.conclave-host`, `com.apple.private.followup`, `com.apple.private.img4.nonce.pdi`, `com.apple.private.mobilerepair.shipmode`, `com.apple.private.security.AppleImage4.user-client`, `com.apple.private.security.restricted-application-groups`, `com.apple.private.usernotifications.bundle-identifiers`, `com.apple.security.application-groups`, `com.apple.security.attestation.access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.springboard.opensensitiveurl`, `com.apple.wipedevice`

</details>

## launchd jobs

- `com.apple.mobilerepaird` (agent): `/System/Library/LaunchAgents/com.apple.mobilerepaird.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [apply: switch mobilerepaird off for every account, it needs repair frameworks no x86 cache has](https://github.com/summythq/anathema/pull/404) (GitHub, 2026-12-20): Crash analysis on build 26C62 from an unofficial project that runs macOS on PCs, not normal Macs.
2. [About Mac parts and service history](https://support.apple.com/en-au/123123) (Apple Support, 2026-11-08): Explains part statuses, notifications and supported Macs for the probably related feature, without naming the process.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss mobilerepaird

Seen it use too much CPU, or know what is missing here? [Open an issue about mobilerepaird](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mobilerepaird%3A%20&process=mobilerepaird) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mobilerepaird%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/mobilerepaird.md)
