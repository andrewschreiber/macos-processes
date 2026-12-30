---
name: "nfcd"
summary: "Controls the Mac's NFC controller and links macOS to the Secure Element, the chip that Apple Pay relies on."
summary_basis: documented
path: "/usr/libexec/nfcd"
kind: daemon
launchd_labels: ["com.apple.nfcd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# nfcd

Controls the Mac's NFC controller and links macOS to the Secure Element, the chip that Apple Pay relies on.

macOS 13 to 27 · Macs and VMs · daemon, runs as \_applepay

[Web page with charts](https://usesour.com/docs/macos/nfcd)

## Is nfcd a virus?

The genuine nfcd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.nfcd"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/nfcd`.

## Can I disable nfcd?

- Probably Apple Pay on the Mac. ([cdsassets.apple.com](https://cdsassets.apple.com/live/3M91W9GR/psd2_2024os/ANSSI202536ST.pdf), inferred)

**Supported way to turn it off.** System Settings \> Wallet & Apple Pay: click a card, then Remove, to remove it from Apple Pay on a Mac with Touch ID. No source found says that this stops nfcd.

## What does nfcd do?

The man page says not to invoke it directly; launchd runs it as the \_applepay user. An Apple security document for Apple Pay on a Mac mini with macOS Sequoia 15.4 lists NFCd, but its presence does not mean that the Mac can read NFC tags.

**Starts.** On demand.

**Connected with.** Apple Pay, Wallet & Apple Pay settings.

**History.** The man page is dated 2016. A 2016 iFixit teardown, reported by NFCW, found an NXP NFC controller with a Secure Element in the Touch Bar MacBook Pro.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 2 MB (1 run) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 24, among them credentials and keys (4), Network and iCloud (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.nfcd`, `com.apple.nfcd.hwmanager`.
- **Network:** Forum users have reported nfcd traffic; no source found explains what it connects to or why.

<details><summary>All 24 entitlements</summary>

**Credentials and keys**

- `com.apple.keystore.access-keychain-keys`
- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`
- `keychain-access-groups`

**Network and iCloud**

- `com.apple.private.network.intcoproc.restricted`

**Other**

- `com.apple.developer.hardened-process`
- `com.apple.mobileactivationd.bridge`
- `com.apple.mobileactivationd.device-identifiers`
- `com.apple.mobileactivationd.spi`
- `com.apple.nfcd.event.notification`
- `com.apple.nfrestore`
- `com.apple.nfstorage`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.applesse.allow`
- `com.apple.private.launchservices.allowedtolaunchinothersessions`
- `com.apple.private.power.notifications`
- `com.apple.private.stockholm.allow`
- `com.apple.private.stockholm.remoteservice`
- `com.apple.security.attestation.access`
- `com.apple.security.exception.files.absolute-path.read-only`
- `com.apple.security.system-groups`
- `com.apple.stockholm.kext.entitlement`
- `com.apple.sts.xpcservice.client`
- `seatbelt-profiles`

</details>

## launchd jobs

- `com.apple.nfcd` (daemon): `/System/Library/LaunchDaemons/com.apple.nfcd.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

1. [Strong Customer Authentication for Apple Pay on Mac mini with M4 running macOS Sequoia 15.4](https://cdsassets.apple.com/live/3M91W9GR/psd2_2024os/ANSSI202536ST.pdf) (Apple, 2025-08-11): Apple's security document on how the parts of Apple Pay on a Mac fit together.
2. [Do macbook pros have built in NFC readers, given they all have applepay?](https://forums.macrumors.com/threads/do-macbook-pros-have-built-in-nfc-readers-given-they-all-have-applepay.2339065/) (MacRumors Forums): Users discuss nfcd traffic and whether a MacBook Pro has NFC hardware.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, result of removing it, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about nfcd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=nfcd%3A%20&process=nfcd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22nfcd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
