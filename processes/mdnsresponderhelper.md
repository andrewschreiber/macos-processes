---
name: "mDNSResponderHelper"
summary: "Root helper that does the few tasks needing more rights than mDNSResponder, the Bonjour and DNS daemon, has."
summary_basis: documented
path: "/usr/sbin/mDNSResponderHelper"
kind: daemon
launchd_labels: ["com.apple.mDNSResponderHelper.reloaded"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# mDNSResponderHelper

Root helper that does the few tasks needing more rights than mDNSResponder, the Bonjour and DNS daemon, has.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/mdnsresponderhelper)

## Why it gets busy

- mDNSResponder asks for a privileged task, such as saving a new computer name or local hostname. ([third-party-mirror.googlesource.com](https://third-party-mirror.googlesource.com/mDNSResponder/+/refs/heads/main/mDNSMacOSX/README.privsep), documented)
- Probably when another device or app claims the Mac's .local name, because macOS then renames the Mac. ([github.com](https://github.com/hyiger/filament-db/pull/1239), inferred)

**Normal or not?** Apple's undated source notes say it starts on demand and exits after about 10 seconds idle, but current versions may differ.

## What you can do

- If the local hostname gained a number, open System Settings \> General \> Sharing, click Edit under Local hostname, and enter a name no other device uses. **Risk:** Devices, scripts and bookmarks using the old .local name must be updated. ([support.apple.com](https://support.apple.com/guide/mac-help/change-computers-local-hostname-mac-mchlp2322/mac), documented)
- If the name keeps changing, find any app on the Mac that advertises over mDNS under the Mac's hostname, then update it or give it its own name. **Risk:** Earlier renames remain; set the old name again in System Settings. ([github.com](https://github.com/hyiger/filament-db/pull/1239), reported)

## Is mDNSResponderHelper a virus?

The genuine mDNSResponderHelper is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.mDNSResponderHelper"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/sbin/mDNSResponderHelper`.

## Can I disable mDNSResponderHelper?

- Probably mDNSResponder could not save a changed computer name or local hostname, for example after a name conflict. ([third-party-mirror.googlesource.com](https://third-party-mirror.googlesource.com/mDNSResponder/+/refs/heads/main/mDNSMacOSX/README.privsep), inferred)
- Probably mDNSResponder could not get DNS keys from the system keychain, if the current version still uses the helper for this. ([third-party-mirror.googlesource.com](https://third-party-mirror.googlesource.com/mDNSResponder/+/refs/heads/main/mDNSMacOSX/README.privsep), inferred)

## What does mDNSResponderHelper do?

mDNSResponder runs as the unprivileged account \_mdnsresponder; Apple's undated source notes list helper tasks such as setting the computer name or local hostname and reading DNS keys from the system keychain. launchd starts the helper, users should not run it by hand, and on macOS 27.3 its entitlements let it write to the system configuration store and preferences.

**Starts.** On demand.

**Connected with.** Bonjour, Local hostname (System Settings \> General \> Sharing), Computer name.

**History.** Its man page says it first appeared in Mac OS X 10.5 Leopard.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 2.5 MB |
| CPU time, idle desktop | 0.09 s in 30 minutes, 0.2 s in the first hour after startup |
| Wakeups, idle desktop | 1612 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.9 to 2 MB (4 runs) |
| CPU time, minimal VM image | 60.91 ms in 15 minutes |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 2. They show what it may do, not what it does.
- **Mach services:** `com.apple.mDNSResponder_Helper`.

<details><summary>All 2 entitlements</summary>

**Other**

- `com.apple.SystemConfiguration.SCDynamicStore-write-access`
- `com.apple.SystemConfiguration.SCPreferences-write-access`

</details>

## launchd jobs

- `com.apple.mDNSResponderHelper.reloaded` (daemon): `/System/Library/LaunchDaemons/com.apple.mDNSResponderHelper.plist`

## Security history

- [CVE-2025-31222](https://support.apple.com/en-us/122716), fixed in macOS Sequoia 15.5: A user may be able to elevate privileges. Apple names the component mDNSResponder, not this process.

## Discussion elsewhere

1. [README.privsep (mDNSResponder source)](https://third-party-mirror.googlesource.com/mDNSResponder/+/refs/heads/main/mDNSMacOSX/README.privsep) (googlesource.com): Source notes on the privilege split, the helper's calls and the design reasons.

## What is missing

A supported way to turn it off, result of removing it, what it connects to, its files on disk.

Do you know more, or did you see it misbehave? [Open an issue about mDNSResponderHelper](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=mDNSResponderHelper%3A%20&process=mDNSResponderHelper) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22mDNSResponderHelper%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
