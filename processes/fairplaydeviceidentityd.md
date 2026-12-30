---
name: "fairplaydeviceidentityd"
summary: "Probably manages the device identity that Apple's FairPlay copy protection uses, with keys held by the system."
summary_basis: inferred
path: "/usr/libexec/fairplaydeviceidentityd"
kind: daemon
launchd_labels: ["com.apple.fairplaydeviceidentityd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fairplaydeviceidentityd

Probably manages the device identity that Apple's FairPlay copy protection uses, with keys held by the system.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_fpsd

[Web page with charts](https://usesour.com/docs/macos/fairplaydeviceidentityd)

## Is fairplaydeviceidentityd a virus?

The genuine fairplaydeviceidentityd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.fairplaydeviceidentityd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/fairplaydeviceidentityd`.

## Can I disable fairplaydeviceidentityd?

**`launchctl disable`** (`com.apple.fairplaydeviceidentityd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

## What does fairplaydeviceidentityd do?

launchd runs it as a system daemon under the \_fpsd account, reached through one Mach service, and it links Apple's DeviceIdentity framework. Its entitlements cover FairPlay kernel drivers, the system keychain, keystore keys, attestation, and device identifiers from mobileactivationd, the device activation service; Apple has no man page for it, and its exact tasks are not publicly documented.

**Starts.** On demand.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.2 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.11 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 11, among them credentials and keys (4), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.fairplaydeviceidentityd`.

<details><summary>All 11 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.fairplay`
- `com.apple.keystore.sik.access`
- `com.apple.private.system-keychain`

**Kernel and hardware**

- `com.apple.private.FairPlayIOKitUserClient.access`

**Other**

- `AvpFairPlayUserClient.access`
- `application-identifier`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.security.attestation.access`

</details>

## launchd jobs

- `com.apple.fairplaydeviceidentityd` (daemon): `/System/Library/LaunchDaemons/com.apple.fairplaydeviceidentityd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, what stops working without it, a supported way to turn it off, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about fairplaydeviceidentityd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fairplaydeviceidentityd%3A%20&process=fairplaydeviceidentityd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fairplaydeviceidentityd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
