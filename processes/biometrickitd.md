---
name: "biometrickitd"
summary: "Supports biometric operations, which on a Mac means Touch ID fingerprint matching."
summary_basis: documented
path: "/usr/libexec/biometrickitd"
kind: daemon
launchd_labels: ["com.apple.biometrickitd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# biometrickitd

Supports biometric operations, which on a Mac means Touch ID fingerprint matching.

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | On demand |
| Connected with | Touch ID, Touch ID & Password settings, Unlocking the Mac with a fingerprint, Apple Pay approval with Touch ID, Password autofill with Touch ID |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27) |
| Discuss | [GitHub issues about biometrickitd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22biometrickitd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=biometrickitd%3A%20&process=biometrickitd) |

## What it does

It runs as root from a launchd job, and Apple's man page says it is not meant to be invoked directly. Apple says enrolled fingerprint data is encrypted and can be read only by the Secure Enclave.

**History.** It already had a man page in macOS Mojave.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.biometrickitd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/biometrickitd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 3.1 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.04 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2.8 to 3 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.biometrickitd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Touch ID would probably stop working for unlocking, Apple Pay, store purchases, autofill and fast user switching. (inferred)

**Supported way to turn it off.** System Settings \> Touch ID & Password: turn off the Touch ID options you do not want. No source says that this stops the daemon.

## Why it gets busy

- A Touch ID match: a posted log shows matching, lockout record and statistics messages within a few milliseconds. ([reported](https://developer.apple.com/forums/content/attachment/1836b4fc-11be-4116-9b45-8162d957ad8f))

## What you can do

- If Touch ID fails, delete the fingerprint in System Settings \> Touch ID & Password and add it again, or add a different finger. **Risk:** The deleted finger will not work until re-enrolled. Changing fingerprints requires your password. ([documented](https://support.apple.com/en-us/102356))
- If only one Touch ID feature fails, check that its option is on in Touch ID & Password settings. **Risk:** Enrolled fingerprints can then approve that action. ([documented](https://support.apple.com/en-us/102356))
- Turn a Magic Keyboard with Touch ID off and on, connect it to the Mac by USB cable, and wait at least 10 seconds before retrying. **Risk:** Keyboard briefly unavailable. ([documented](https://support.apple.com/en-us/102356))

## What it can reach

- **Entitlements:** 11, among them security controls (1), credentials and keys (2), kernel and hardware (1), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.biometrickitd`.

<details><summary>All entitlements</summary>

**Security controls:** `com.apple.private.endpoint-security.submit.authentication.touchid`

**Credentials and keys:** `com.apple.keystore.device`, `com.apple.keystore.sik.access`

**Kernel and hardware:** `com.apple.private.hid.client.event-dispatch`

**Network and iCloud:** `com.apple.private.network.intcoproc.restricted`

**Other:** `com.apple.private.SkyLight.displaycontrol`, `com.apple.private.ZhuGeSupport.CopyValue`, `com.apple.private.applemesa.allow`, `com.apple.private.bmk.remote.allow`, `com.apple.private.storagekitd.statuschange`, `com.apple.tailspin.dump-output`

</details>

## Files

- `/Library/Preferences/com.apple.biometrickitd.plist`: The daemon's preferences. A posted log shows it writing daily Touch ID statistics here. ([source](https://developer.apple.com/forums/content/attachment/1836b4fc-11be-4116-9b45-8162d957ad8f))

## Management profile keys

- `allowFingerprintForUnlock`: If false, Touch ID cannot unlock the device. Since macOS 10.12.4. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `allowFingerprintModification`: If false, the user cannot change Touch ID fingerprints. Since macOS 14.0. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))
- `enforcedFingerprintTimeout`: Seconds after which fingerprint unlock requires a password. Default 172,800. Since macOS 12.0. ([source](https://raw.githubusercontent.com/apple/device-management/release/mdm/profiles/com.apple.applicationaccess.yaml))

## launchd jobs

- `com.apple.biometrickitd` (daemon): `/System/Library/LaunchDaemons/com.apple.biometrickitd.plist`

## Security history

- [CVE-2025-24237](https://support.apple.com/en-us/122373), fixed in macOS Sequoia 15.4: An app may be able to cause unexpected system termination. Apple names the component BiometricKit, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [\[RFC / Research handoff\] Goodix GF3656 / Touch ID on piano: verified QTEE + sensor path, biometrickitd blocker, open questions](https://github.com/counhopig/xiaomipad-8pro-macos-linux/issues/41) (github.com, 2026-12-29): Research notes, mostly in Chinese, on non-Apple hardware, inferring from disassembly how the daemon finds sensors and queues operations.
2. [Log attachment on the Apple Developer Forums](https://developer.apple.com/forums/content/attachment/1836b4fc-11be-4116-9b45-8162d957ad8f) (developer.apple.com, 2024-03-18): Real daemon log lines from a Touch ID match, to compare with your own.

## Not known yet

- How to tell normal work from a problem
- What it connects to

## Discuss biometrickitd

Seen it use too much CPU, or know what is missing here? [Open an issue about biometrickitd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=biometrickitd%3A%20&process=biometrickitd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22biometrickitd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/biometrickitd.md)
