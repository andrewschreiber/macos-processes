---
name: "DumpPanicRecoveryOS"
summary: "Probably turns kernel panic data connected with recoveryOS into a panic report. Apple does not appear to document it."
summary_basis: inferred
path: "/usr/libexec/DumpPanicRecoveryOS"
kind: daemon
launchd_labels: ["com.apple.DumpPanicRecoveryOS"]
macos_versions: ["26","27"]
macos_versions_without: ["13","14","15"]
runs_on: not-seen
seen_on_mac: []
seen_in_vm: []
checked_on: "27.3 (26C62)"
researched: 2026-12-30
---

# DumpPanicRecoveryOS

Probably turns kernel panic data connected with recoveryOS into a panic report. Apple does not appear to document it.

macOS 26, 27 · Not seen running yet · daemon, runs as root

[Web page with charts](https://usesour.com/docs/macos/dumppanicrecoveryos)

## Is DumpPanicRecoveryOS a virus?

The genuine DumpPanicRecoveryOS is part of macOS. Malware can copy a name, so check the running process: take its PID from Activity Monitor and put it in place of `PID`.

```sh
codesign -v -R='anchor apple and identifier "com.apple.DumpPanicRecoveryOS"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DumpPanicRecoveryOS`.

## Can I disable DumpPanicRecoveryOS?

- Panic reports connected with recoveryOS may not be created (untested). (inferred)

## What does DumpPanicRecoveryOS do?

This root launchd daemon starts at load, is kept alive, links PanicProcessingSupport, OSAnalytics and CoreDiagnostics, and has entitlements for DumpPanic storage, the VM volume, disk devices and a core dump encryption key. A Mojave man page says the similarly named DumpPanic reads panic log information and writes a panic report to disk, but no source found explains how the two divide the work, or whether this one handles panics from recoveryOS or runs there.

**Starts.** At startup, restarted under conditions.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## Where it runs

- **macOS versions:** 26, 27. Not in 13, 14, 15
- **Mac or VM:** Not seen running yet

## What it can reach

- **Entitlements:** 27, among them protected system storage (3), credentials and keys (2), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All 27 entitlements</summary>

**Protected system storage**

- `com.apple.private.security.storage.DumpPanic`
- `com.apple.private.security.storage.spindump`
- `com.apple.rootless.volume.VM`

**Credentials and keys**

- `com.apple.keystore.sik.access`
- `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware**

- `com.apple.private.iokit.system-nvram-allow`
- `com.apple.security.iokit-user-client-class`

**Other**

- `com.apple.AppleNVMeNamespaceDevice.allow`
- `com.apple.TapToRadarKit.service-access`
- `com.apple.frontboard.launchapplications`
- `com.apple.osanalytics.otatasking-service-access`
- `com.apple.private.ApplePMGRUserClient.access`
- `com.apple.private.ApplePMGRUserClient.get-bpr`
- `com.apple.private.AppleSoCMiscUserClient.access`
- `com.apple.private.AppleSoCMiscUserClient.get-bpr`
- `com.apple.private.MobileGestalt.AllowedProtectedKeys`
- `com.apple.private.coredump-encryption-key`
- `com.apple.private.diagnostic-intelligence`
- `com.apple.private.intelligenceplatform.client-identifier`
- `com.apple.private.intelligenceplatform.use-cases`
- `com.apple.private.roots-installed-read-only`
- `com.apple.private.security.disk-device-access`
- `com.apple.private.security.file-unencrypt-access`
- `com.apple.security.exception.mach-lookup.global-name`
- `com.apple.security.system-groups`
- `com.apple.springboard.CFUserNotification`
- `com.apple.springboard.remote-alert`

</details>

## launchd jobs

- `com.apple.DumpPanicRecoveryOS` (daemon): `/System/Library/LaunchDaemons/com.apple.DumpPanicRecoveryOS.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## What is missing

Why it gets busy, how to tell normal work from a problem, fixes specific to this process, a supported way to turn it off, result of removing it, what it connects to, its files on disk, a useful discussion of it.

Do you know more, or did you see it misbehave? [Open an issue about DumpPanicRecoveryOS](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpPanicRecoveryOS%3A%20&process=DumpPanicRecoveryOS) with your macOS version, or read the [existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpPanicRecoveryOS%22).

*Researched and written by AI. A second AI pass checked the sources it could open, but no person has reviewed every page. [How we work](../METHOD.md).*
