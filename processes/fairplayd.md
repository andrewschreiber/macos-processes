---
name: "fairplayd"
summary: "Background daemon for FairPlay, Apple's copy protection. It helps control access to protected streams, and its launchd services and entitlements also tie it to App Store and Apple Arcade apps."
summary_basis: reported
path: "/System/Library/PrivateFrameworks/CoreFP.framework/Versions/A/fairplayd"
kind: daemon
launchd_labels: ["com.apple.fairplayd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# fairplayd

Background daemon for FairPlay, Apple's copy protection. It helps control access to protected streams, and its launchd services and entitlements also tie it to App Store and Apple Arcade apps.

| | |
|---|---|
| Kind | daemon |
| Runs as | \_fpsd |
| Starts | Restarted under conditions |
| Connected with | Protected video streaming, iPhone and iPad apps on Apple silicon Macs, App Store apps, Apple Arcade |
| macOS versions | 13, 14, 15, 26, 27 |
| Runs on | Macs and VMs (Mac: macOS 26, 27; VM: macOS 27) |
| Discuss | [GitHub issues about fairplayd](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fairplayd%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fairplayd%3A%20&process=fairplayd) |

## What it does

It runs as the hidden user \_fpsd, with entitlements for FairPlay kernel drivers, the App Store daemon, App Store receipts and its own protected storage. Apple publishes no man page for it.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.fairplayd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/PrivateFrameworks/CoreFP.framework/Versions/A/fairplayd`.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.3 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.08 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

**Our test.** We removed it together with the rest of a group of 140 launchd jobs. The VM had no display. It booted, stayed up, ran programs, and passed checks of sudo, DNS and TLS; nothing else was checked. We did not test removing it alone.

**`launchctl disable`** (`com.apple.fairplayd`). With System Integrity Protection on, the command reported success, but the service was back after a restart. With it off, it stayed off. [Tested with 80 others](../METHOD.md).

- Encrypted iPhone and iPad apps from the App Store would probably not open; they reportedly fail when FairPlay is unavailable, for example with SIP off on Apple silicon. ([inferred](https://mjtsai.com/blog/2020/12/04/ios-apps-on-mac-require-system-integrity-protection))
- FairPlay-protected streams would probably fail to play. ([inferred](https://www.sir-apfelot.de/was-ist-fairplayd-und-warum-laeuft-dieser-prozess-auf-meinem-mac-61197/))

## Why it gets busy

**Normal or not?** It runs constantly because launchd keeps it alive. A black picture when you record or share protected video is caused by the copy protection, not a fault.

## What you can do

- If iPhone or iPad apps do not open and the log shows EXEC\_EXIT\_REASON\_FAIRPLAY\_DECRYPT, one guide renames /private/var/db/fpsd/SC Info as a backup, restarts, then opens the app twice. **Risk:** Changes a system database with sudo; the rebuild needs internet and an App Store login. Verified by the author on one Mac with macOS 15.7.7. Keep the renamed folder to undo it. ([reported](https://github.com/Nishikinonakai/fix-ios-apps-not-launching-on-apple-silicon-mac))

## What it can reach

- **Entitlements:** 11, among them protected system storage (2), security controls (1), credentials and keys (1), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** 6, for example `com.apple.arcade.fpsd`, `com.apple.fairplayd`, `com.apple.fairplayd.xpc`.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.fpsd`, `com.apple.rootless.storage.fpsd`

**Security controls:** `com.apple.private.security.bootpolicy`

**Credentials and keys:** `com.apple.keystore.fairplay`

**Kernel and hardware:** `com.apple.private.FairPlayIOKitUserClient.access`

**Other:** `AvpFairPlayUserClient.access`, `adi-client`, `com.apple.arcade.fpsd`, `com.apple.fp.receipt`, `com.apple.mobileactivationd.spi`, `com.apple.private.appstored`

</details>

## Files

- `/private/var/db/fpsd/SC Info/SC Info.sidb`: FairPlay key database for iPhone and iPad apps, according to one troubleshooting guide. The link to fairplayd, which the guide does not name, is inferred from its fpsd storage entitlement. ([source](https://github.com/Nishikinonakai/fix-ios-apps-not-launching-on-apple-silicon-mac))

## launchd jobs

- `com.apple.fairplayd` (daemon): `/System/Library/LaunchDaemons/com.apple.fairplayd.plist`

## Security history

- [CVE-2021-1791](https://support.apple.com/HT212147), fixed in macOS Big Sur 11.2: A malicious application may be able to disclose kernel memory. Apple names the component FairPlay, not this process.

## Discussion elsewhere

Most useful first, by focus, evidence, resolution and how recent it is.

1. [Fix: iOS apps won't launch / do nothing when clicked on Apple Silicon Macs](https://github.com/Nishikinonakai/fix-ios-apps-not-launching-on-apple-silicon-mac) (GitHub, 2026): Log lines, cause, full commands and rollback for a corrupt FairPlay database; does not name fairplayd.

## Not known yet

- A supported way to turn it off
- Why it gets busy
- What it connects to

## Discuss fairplayd

Seen it use too much CPU, or know what is missing here? [Open an issue about fairplayd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=fairplayd%3A%20&process=fairplayd) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22fairplayd%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/fairplayd.md)
