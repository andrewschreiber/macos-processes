---
name: "suhelperd"
summary: "Root helper daemon for macOS Software Update that does privileged work, such as creating the folder for a download."
summary_basis: documented
path: "/System/Library/CoreServices/Software Update.app/Contents/Resources/suhelperd"
kind: daemon
launchd_labels: ["com.apple.suhelperd"]
macos_versions: ["13","14","15","26","27"]
macos_versions_without: []
runs_on: vm-and-bare-metal
seen_on_mac: ["26","27"]
seen_in_vm: ["26","27"]
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# suhelperd

Root helper daemon for macOS Software Update that does privileged work, such as creating the folder for a download.

macOS 13 to 27 · Macs and VMs · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/suhelperd)

## Why is suhelperd using so much CPU?

- A Software Update or Command Line Tools download starts, and the update service asks suhelperd to create the download folder. The source shows activity, not high CPU use. ([github.com](https://github.com/tiann/iDroid/pull/4293), reported)

## What you can do

- If downloads fail with SUErrorDomain 209 in a trimmed macOS VM image and install.log shows "Failed allocation of suhelperd proxy object", restore the com.apple.suhelperd launchd job so it can start on demand. **Risk:** Brings back a root update service. Error 209 can have other causes, so check the log line first. ([github.com](https://github.com/tiann/iDroid/pull/4293), reported)

## Is suhelperd a virus?

The genuine suhelperd is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.suhelperd"' PID && echo "signed by Apple"
```

Apple's file is at `/System/Library/CoreServices/Software Update.app/Contents/Resources/suhelperd`.

## Can I disable suhelperd?

- Software Update downloads fail with SUErrorDomain 209, "The update could not be verified". Seen in macOS VM guests with the job removed. ([github.com](https://github.com/tiann/iDroid/pull/2913), reported)
- Command Line Tools requested by xcode-select --install or the Homebrew installer do not install. ([github.com](https://github.com/tiann/iDroid/pull/4293), reported)

**Supported way to turn it off.** System Settings \> General \> Software Update \> Info button next to Automatic Updates. This turns off automatic downloads and installs, not suhelperd itself, which manual updates may still use.

## What does suhelperd do?

Apple's man page says it has no user interface; other update processes reach it through the Mach service com.apple.suhelperd, where a 2022 Trend Micro analysis counted 45 service routines, not all open to unprivileged clients. Its entitlements include com.apple.rootless.install, which lets it write to locations that System Integrity Protection guards.

**Starts.** On demand.

**Connected with.** Software Update in System Settings, softwareupdate command, Command Line Tools for Xcode installation.

## What it costs

| Measurement | Result |
|---|---|
| Memory, idle desktop | 4.7 MB |
| CPU time, idle desktop | 0 s in 30 minutes, 0.06 s in the first hour after startup |
| Wakeups, idle desktop | 0 in 30 minutes |
| Started by launchd | 1 time in the first hour |
| Memory, login screen | 1.8 MB (4 runs) |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 13, 14, 15, 26, 27
- **Mac or VM:** Macs and VMs (Mac: macOS 26, 27; VM: macOS 26, 27)

## What it can reach

- **Entitlements:** 18, among them protected system storage (3), security controls (1), credentials and keys (4), kernel and hardware (1). They show what it may do, not what it does.
- **Mach services:** `com.apple.suhelperd`.

<details><summary>All 18 entitlements</summary>

**Protected system storage**

- `com.apple.rootless.critical`
- `com.apple.rootless.install`
- `com.apple.rootless.storage.SoftwareUpdate`

**Security controls**

- `com.apple.private.security.bootpolicy`

**Credentials and keys**

- `com.apple.keystore.filevault`
- `com.apple.keystore.stash.access`
- `com.apple.private.LocalAuthentication.ContextData.ExtendedMaxAge`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.kernel.darkboot`

**Other**

- `com.apple.AppleNVMeEAN.allow`
- `com.apple.MobileAsset.SoftwareUpdate`
- `com.apple.cache_delete.critical_level_relinquish_purge`
- `com.apple.private.AuthorizationServices`
- `com.apple.private.CacheDelete`
- `com.apple.private.assets.change-daemon-config`
- `com.apple.private.configurationprofiles.bootstraptoken.readwrite`
- `com.apple.private.mobilestoredemo.enabledemo`
- `com.apple.private.securityd.stash`

</details>

## Files

- `/var/log/install.log`: Logs suhelperd starts and the update service's failed connections to it. ([source](https://github.com/tiann/iDroid/pull/4293))

## launchd jobs

- `com.apple.suhelperd` (daemon): `/System/Library/LaunchDaemons/com.apple.suhelperd.plist`

## Security history

- [CVE-2022-22639](https://support.apple.com/en-us/HT213183), fixed in macOS Monterey 12.3: An application may be able to gain elevated privileges. Apple's entry does not name suhelperd. Trend Micro's analysis ties the flaw to it. Apple names the component SoftwareUpdate, not this process.

## Discussion elsewhere

1. [kernel, fwprep, app: fix macOS Software Update and Command Line Tools install](https://github.com/tiann/iDroid/pull/2913) (GitHub, 2026-12-17): Earlier, unmerged work on the same failure, tested on a macOS 27.2.1 guest.
2. [macOS: softwareupdate downloads again (suhelperd kept on demand)](https://github.com/tiann/iDroid/pull/4293) (GitHub, 2026-12-21): Log lines, cause and merged fix for a VM guest where removing suhelperd broke every update download.

## What is missing

How to tell normal work from a problem, result of removing it, what it connects to.

Do you know more, or did you see it misbehave? [Open an issue about suhelperd](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=suhelperd%3A%20&process=suhelperd) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22suhelperd%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
