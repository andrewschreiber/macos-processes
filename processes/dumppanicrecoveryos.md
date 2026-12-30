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

| | |
|---|---|
| Kind | daemon |
| Runs as | root |
| Starts | At startup, restarted under conditions |
| macOS versions | 26, 27. Not in 13, 14, 15 |
| Runs on | Not seen running yet |
| Discuss | [GitHub issues about DumpPanicRecoveryOS](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpPanicRecoveryOS%22) · [Open a new one](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpPanicRecoveryOS%3A%20&process=DumpPanicRecoveryOS) |

## What it does

This root launchd daemon starts at load, is kept alive, links PanicProcessingSupport, OSAnalytics and CoreDiagnostics, and has entitlements for DumpPanic storage, the VM volume, disk devices and a core dump encryption key. A Mojave man page says the similarly named DumpPanic reads panic log information and writes a panic report to disk, but no source found explains how the two divide the work, or whether this one handles panics from recoveryOS or runs there.

## Is this the real one?

The name proves nothing. Check the running process: take its PID from Activity Monitor and put it in place of `PID`:

```sh
codesign -v -R='anchor apple and identifier "com.apple.DumpPanicRecoveryOS"' PID && echo "signed by Apple"
```

Apple's file is at `/usr/libexec/DumpPanicRecoveryOS`.

## What it costs

| Measurement | Result |
|---|---|
| Idle desktop | Not running in our test VM |

From test VMs, not limits for your Mac. [How we measured](../METHOD.md).

## What happens without it

- Panic reports connected with recoveryOS may not be created (untested). (inferred)

## What it can reach

- **Entitlements:** 27, among them protected system storage (3), credentials and keys (2), kernel and hardware (2). They show what it may do, not what it does.

<details><summary>All entitlements</summary>

**Protected system storage:** `com.apple.private.security.storage.DumpPanic`, `com.apple.private.security.storage.spindump`, `com.apple.rootless.volume.VM`

**Credentials and keys:** `com.apple.keystore.sik.access`, `com.apple.private.applecredentialmanager.allow`

**Kernel and hardware:** `com.apple.private.iokit.system-nvram-allow`, `com.apple.security.iokit-user-client-class`

**Other:** `com.apple.AppleNVMeNamespaceDevice.allow`, `com.apple.TapToRadarKit.service-access`, `com.apple.frontboard.launchapplications`, `com.apple.osanalytics.otatasking-service-access`, `com.apple.private.ApplePMGRUserClient.access`, `com.apple.private.ApplePMGRUserClient.get-bpr`, `com.apple.private.AppleSoCMiscUserClient.access`, `com.apple.private.AppleSoCMiscUserClient.get-bpr`, `com.apple.private.MobileGestalt.AllowedProtectedKeys`, `com.apple.private.coredump-encryption-key`, `com.apple.private.diagnostic-intelligence`, `com.apple.private.intelligenceplatform.client-identifier`, `com.apple.private.intelligenceplatform.use-cases`, `com.apple.private.roots-installed-read-only`, `com.apple.private.security.disk-device-access`, `com.apple.private.security.file-unencrypt-access`, `com.apple.security.exception.mach-lookup.global-name`, `com.apple.security.system-groups`, `com.apple.springboard.CFUserNotification`, `com.apple.springboard.remote-alert`

</details>

## launchd jobs

- `com.apple.DumpPanicRecoveryOS` (daemon): `/System/Library/LaunchDaemons/com.apple.DumpPanicRecoveryOS.plist`

## Security history

We found no Apple security entry that names it. There may be one.

## Discussion elsewhere

We found no useful discussion yet.

## Not known yet

- Result of removing it
- A supported way to turn it off
- Why it gets busy
- How to tell normal work from a problem
- Fixes specific to this process
- What it connects to
- Its files on disk

## Discuss DumpPanicRecoveryOS

Seen it use too much CPU, or know what is missing here? [Open an issue about DumpPanicRecoveryOS](https://github.com/andrewschreiber/macos-processes/issues/new?template=process.yml&title=DumpPanicRecoveryOS%3A%20&process=DumpPanicRecoveryOS) with your macOS version and what you saw. [Existing issues](https://github.com/andrewschreiber/macos-processes/issues?q=is%3Aissue%20%22DumpPanicRecoveryOS%22) · [Edit this page](https://github.com/andrewschreiber/macos-processes/edit/main/processes/dumppanicrecoveryos.md)
